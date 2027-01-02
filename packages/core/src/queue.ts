import { randomId, sameDigest, sha256, ticketSecret } from "./crypto.js";
import { dayStart, localDay } from "./day.js";
import { estimate, ewma, quote } from "./eta.js";
import type { Repo } from "./store.js";
import { ACTIVE, type JoinInput, type Location, OPEN, type Ticket, type TicketStatus } from "./types.js";

export type ErrorCode = "NOT_FOUND" | "CONFLICT" | "BAD_REQUEST" | "CLOSED" | "TOO_MANY_REQUESTS" | "UNAUTHORIZED";

export class QueueError extends Error {
  constructor(readonly code: ErrorCode, message: string) {
    super(message);
  }
}

const MIN = 60_000;
const LATE_PUSH_MIN = 10;
const MAX_LATE = 2;
/** A visit still open after this long was forgotten: nobody waits twelve hours for a haircut. */
const FORGOTTEN_MS = 12 * 60 * MIN;

/** Tells subscribers a location's line changed. */
export class Bus {
  private listeners = new Map<string, Set<() => void>>();
  on(locationId: string, fn: () => void): () => void {
    const set = this.listeners.get(locationId) ?? new Set();
    set.add(fn);
    this.listeners.set(locationId, set);
    return () => set.delete(fn);
  }
  emit(locationId: string) {
    for (const fn of this.listeners.get(locationId) ?? []) fn();
  }
}

/** At most `limit` times per key in the last `windowMs`. */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  constructor(private limit: number, private windowMs: number) {}

  private recent(key: string, now: number): number[] {
    return (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
  }
  full(key: string, now: number): boolean {
    return this.recent(key, now).length >= this.limit;
  }
  add(key: string, now: number) {
    // Forget the ones nobody has used lately, so the list can't grow for ever.
    if (this.hits.size > 10_000) for (const k of this.hits.keys()) if (!this.recent(k, now).length) this.hits.delete(k);
    this.hits.set(key, [...this.recent(key, now), now]);
  }
}

export interface PublicTicket {
  id: string;
  code: string;
  name: string;
  status: TicketStatus;
  serviceName: string;
  position: number | null;
  waitMin: number | null;
  etaMs: number | null;
  arriveByMs: number | null;
  canRunLate: boolean;
}

export interface BoardTicket {
  id: string;
  code: string;
  name: string;
  partySize: number;
  serviceId: string;
  serviceName: string;
  status: TicketStatus;
  joinedAt: number;
  notifiedAt: number | null;
  startedAt: number | null;
  position: number | null;
  waitMin: number | null;
  waitedMin: number;
  phoneHint: string | null;
  smsConsent: boolean;
  lateCount: number;
  overdue: boolean;
  version: number;
}

export interface PublicLocation {
  slug: string;
  name: string;
  open: boolean;
  staffOnDuty: number;
  services: { id: string; name: string; minutes: number; waitMin: number }[];
  waiting: number;
}

export interface Board {
  location: PublicLocation & { arriveWithinMin: number };
  tickets: BoardTicket[];
  today: { served: number; noShows: number; left: number; avgWaitMin: number | null; avgServiceMin: Record<string, number> };
  outbox: { ticketCode: string; to: string; body: string; createdAt: number }[];
}

export class Queue {
  constructor(
    private repo: Repo,
    private bus = new Bus(),
  ) {}

  /**
   * Joins per address. People on the shop's own Wi-Fi share one, so this stops a script that
   * fills the line, not a busy Saturday.
   */
  private joins = new RateLimiter(20, 10 * MIN);
  /** Wrong PINs, per address and per location, so neither one guesser nor many get far. */
  private wrongPins = { address: new RateLimiter(5, 10 * MIN), location: new RateLimiter(30, 60 * MIN) };

  get events() {
    return this.bus;
  }

  async location(slug: string): Promise<Location> {
    const loc = await this.repo.getLocation(slug);
    if (!loc) throw new QueueError("NOT_FOUND", "No such location");
    return loc;
  }

  async publicLocation(slug: string, now: number): Promise<PublicLocation> {
    const loc = await this.location(slug);
    const tickets = await this.repo.listTickets(loc.id, OPEN);
    const stats = await this.repo.getStats(loc.id);
    return {
      slug: loc.slug, name: loc.name, open: loc.open, staffOnDuty: loc.staffOnDuty,
      waiting: tickets.filter((t) => ACTIVE.includes(t.status)).length,
      services: loc.services.map((s) => ({ ...s, waitMin: quote(loc, tickets, stats, s.id, now) })),
    };
  }

  /** True while this address, or this location, has had too many wrong PINs. */
  pinPaused(slug: string, deviceKey: string, now: number) {
    return this.wrongPins.address.full(deviceKey, now) || this.wrongPins.location.full(slug, now);
  }
  wrongPin(slug: string, deviceKey: string, now: number) {
    this.wrongPins.address.add(deviceKey, now);
    this.wrongPins.location.add(slug, now);
  }

  /** One change to a location at a time, then tell everyone who is watching its line. */
  private async change<T>(locationId: string, fn: (repo: Repo, loc: Location) => Promise<T>): Promise<T> {
    const result = await this.repo.exclusive(locationId, async (repo) => {
      const loc = await repo.getLocationById(locationId);
      if (!loc) throw new QueueError("NOT_FOUND", "No such location");
      return fn(repo, loc);
    });
    this.bus.emit(locationId);
    return result;
  }

  async join(input: JoinInput, deviceKey: string, now: number): Promise<{ ticket: PublicTicket; secret: string }> {
    const { id: locationId } = await this.location(input.slug);
    const keyHash = await sha256(input.idempotencyKey);
    return this.change(locationId, async (repo, loc) => {
      // The same device asking again, because the first answer never reached it.
      const before = await repo.findByIdempotencyKey(loc.id, keyHash);
      if (before) return { ticket: await this.publicTicket(loc, before, now, repo), secret: await ticketSecret(input.idempotencyKey, before.id) };

      if (!loc.open) throw new QueueError("CLOSED", `${loc.name} isn't taking walk-ins right now`);
      if (!loc.services.some((s) => s.id === input.serviceId)) throw new QueueError("BAD_REQUEST", "Unknown service");
      if (input.smsConsent && !input.phone) throw new QueueError("BAD_REQUEST", "Add a phone number to get a text");
      const device = `${loc.id}:${deviceKey}`;
      if (this.joins.full(device, now)) {
        throw new QueueError("TOO_MANY_REQUESTS", "Too many people joined from this connection; try again in a few minutes");
      }
      this.joins.add(device, now);
      const n = await repo.nextCode(loc.id, localDay(now, loc.timezone));
      const id = randomId();
      const secret = await ticketSecret(input.idempotencyKey, id);
      const ticket: Ticket = {
        id, locationId: loc.id, code: `A${n}`, name: input.name, partySize: input.partySize,
        serviceId: input.serviceId, phone: input.smsConsent ? (input.phone ?? null) : null, smsConsent: input.smsConsent,
        status: "waiting", joinedAt: now, notifiedAt: null, startedAt: null, finishedAt: null, queueKey: now,
        lateCount: 0, secretHash: await sha256(secret), idempotencyKey: keyHash, version: 1,
      };
      await repo.insertTicket(ticket);
      return { ticket: await this.publicTicket(loc, ticket, now, repo), secret };
    });
  }

  private async customerTicket(ticketId: string, secret: string): Promise<{ loc: Location; t: Ticket }> {
    const t = await this.repo.getTicket(ticketId);
    // Same error for "no such ticket" and "wrong secret", so ids can't be probed.
    if (!t || !sameDigest(t.secretHash, await sha256(secret))) throw new QueueError("NOT_FOUND", "Ticket not found");
    const loc = await this.repo.getLocationById(t.locationId);
    if (!loc) throw new QueueError("NOT_FOUND", "Ticket not found");
    return { loc, t };
  }

  async locationIdOf(ticketId: string): Promise<string> {
    const t = await this.repo.getTicket(ticketId);
    if (!t) throw new QueueError("NOT_FOUND", "Ticket not found");
    return t.locationId;
  }

  async status(ticketId: string, secret: string, now: number): Promise<PublicTicket> {
    const { loc, t } = await this.customerTicket(ticketId, secret);
    return this.publicTicket(loc, t, now);
  }

  /** A change the customer makes to their own ticket, as it stands once it's their turn to write. */
  private async customerChange(
    ticketId: string, secret: string, now: number, patch: (t: Ticket) => Partial<Ticket>,
  ): Promise<PublicTicket> {
    const { loc } = await this.customerTicket(ticketId, secret);
    return this.change(loc.id, async (repo, loc) => {
      const t = (await repo.getTicket(ticketId))!;
      const next = await repo.updateTicket(t.id, t.version, patch(t));
      if (!next) throw new QueueError("CONFLICT", "Your ticket just changed; refresh and try again");
      return this.publicTicket(loc, next, now, repo);
    });
  }

  async runLate(ticketId: string, secret: string, now: number): Promise<PublicTicket> {
    return this.customerChange(ticketId, secret, now, (t) => {
      if (t.status !== "waiting") throw new QueueError("BAD_REQUEST", "You can only push back while waiting");
      if (t.lateCount >= MAX_LATE) throw new QueueError("BAD_REQUEST", "You've already pushed back twice");
      return { queueKey: Math.max(t.queueKey, now) + LATE_PUSH_MIN * MIN, lateCount: t.lateCount + 1 };
    });
  }

  async leave(ticketId: string, secret: string, now: number): Promise<PublicTicket> {
    return this.customerChange(ticketId, secret, now, (t) => {
      if (!ACTIVE.includes(t.status)) throw new QueueError("BAD_REQUEST", "This ticket is no longer in the line");
      return { status: "left", finishedAt: now, phone: null };
    });
  }

  private async publicTicket(loc: Location, t: Ticket, now: number, repo: Repo = this.repo): Promise<PublicTicket> {
    const open = await repo.listTickets(loc.id, OPEN);
    const est = estimate(loc, open, await repo.getStats(loc.id), now).find((e) => e.ticketId === t.id);
    return {
      id: t.id, code: t.code, name: t.name, status: t.status,
      serviceName: loc.services.find((s) => s.id === t.serviceId)?.name ?? "",
      position: est?.position ?? null, waitMin: est?.waitMin ?? null, etaMs: est?.etaMs ?? null,
      arriveByMs: t.status === "notified" && t.notifiedAt ? t.notifiedAt + loc.arriveWithinMin * MIN : null,
      canRunLate: t.status === "waiting" && t.lateCount < MAX_LATE,
    };
  }

  // ---- Staff ----

  async board(slug: string, now: number): Promise<Board> {
    const loc = await this.location(slug);
    const today = dayStart(now, loc.timezone);
    const open = await this.repo.listTickets(loc.id, OPEN);
    const closed = await this.repo.listTickets(loc.id, ["done", "no_show", "left"], today);
    const stats = await this.repo.getStats(loc.id);
    const est = new Map(estimate(loc, open, stats, now).map((e) => [e.ticketId, e]));
    const svcName = (id: string) => loc.services.find((s) => s.id === id)?.name ?? id;
    const done = closed.filter((t) => t.status === "done" && t.startedAt);
    const outbox = await this.repo.listOutbox(loc.id, today, 8);
    const codes = new Map([...open, ...closed].map((t) => [t.id, t.code]));
    const pub = await this.publicLocation(slug, now);
    return {
      location: { ...pub, arriveWithinMin: loc.arriveWithinMin },
      tickets: open
        .map((t) => ({
          id: t.id, code: t.code, name: t.name, partySize: t.partySize, serviceId: t.serviceId,
          serviceName: svcName(t.serviceId), status: t.status, joinedAt: t.joinedAt, notifiedAt: t.notifiedAt,
          startedAt: t.startedAt, position: est.get(t.id)?.position ?? null, waitMin: est.get(t.id)?.waitMin ?? null,
          waitedMin: Math.round((now - t.joinedAt) / MIN), phoneHint: t.phone ? `••${t.phone.slice(-2)}` : null,
          smsConsent: t.smsConsent, lateCount: t.lateCount, version: t.version,
          overdue: t.status === "notified" && !!t.notifiedAt && now > t.notifiedAt + loc.arriveWithinMin * MIN,
        }))
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || (a.startedAt ?? 0) - (b.startedAt ?? 0)),
      today: {
        served: done.length,
        noShows: closed.filter((t) => t.status === "no_show").length,
        left: closed.filter((t) => t.status === "left").length,
        avgWaitMin: done.length ? Math.round(done.reduce((s, t) => s + (t.startedAt! - t.joinedAt), 0) / done.length / MIN) : null,
        avgServiceMin: Object.fromEntries(stats.map((s) => [s.serviceId, Math.round(s.avgMinutes * 10) / 10])),
      },
      outbox: outbox.map((m) => ({ ticketCode: codes.get(m.ticketId) ?? "", to: `••${m.to.slice(-2)}`, body: m.body, createdAt: m.createdAt })),
    };
  }

  private async transition(
    slug: string, ticketId: string, version: number, from: TicketStatus[],
    patch: (t: Ticket, loc: Location, repo: Repo) => Partial<Ticket> | Promise<Partial<Ticket>>,
    then?: (after: Ticket, loc: Location, repo: Repo) => Promise<void>,
  ): Promise<number> {
    const { id: locationId } = await this.location(slug);
    return this.change(locationId, async (repo, loc) => {
      const t = await repo.getTicket(ticketId);
      if (!t || t.locationId !== loc.id) throw new QueueError("NOT_FOUND", "Ticket not found");
      if (t.version !== version) throw new QueueError("CONFLICT", `${t.code} was just changed by someone else`);
      if (!from.includes(t.status)) throw new QueueError("BAD_REQUEST", `${t.code} is ${t.status.replace("_", " ")}`);
      const after = await repo.updateTicket(t.id, version, await patch(t, loc, repo));
      if (!after) throw new QueueError("CONFLICT", `${t.code} was just changed by someone else`);
      await then?.(after, loc, repo);
      return after.version;
    });
  }

  async notify(slug: string, ticketId: string, version: number, now: number) {
    // The text is stored together with the call, so nobody is called without being told.
    return this.transition(slug, ticketId, version, ["waiting"], () => ({ status: "notified", notifiedAt: now }), async (after, loc, repo) => {
      if (!after.smsConsent || !after.phone) return;
      await repo.addOutbox({
        id: randomId(), ticketId: after.id, channel: "sms", to: after.phone, createdAt: now,
        body: `${loc.name}: ${after.name}, you're next (${after.code}). Please come in within ${loc.arriveWithinMin} minutes.`,
      });
    });
  }

  async start(slug: string, ticketId: string, version: number, now: number) {
    return this.transition(slug, ticketId, version, ["waiting", "notified"], async (_t, loc, repo) => {
      const serving = (await repo.listTickets(loc.id, ["serving"])).length;
      if (serving >= loc.staffOnDuty) {
        throw new QueueError("BAD_REQUEST", `All ${loc.staffOnDuty} staff are busy; finish someone or add staff first`);
      }
      return { status: "serving", startedAt: now };
    });
  }

  async finish(slug: string, ticketId: string, version: number, now: number) {
    return this.transition(slug, ticketId, version, ["serving"], () => ({ status: "done", finishedAt: now, phone: null }), async (after, loc, repo) => {
      const svc = loc.services.find((s) => s.id === after.serviceId);
      if (!svc || !after.startedAt) return;
      const prev = (await repo.getStats(loc.id)).find((s) => s.serviceId === svc.id);
      const minutes = (now - after.startedAt) / MIN / (1 + 0.25 * (after.partySize - 1));
      await repo.saveStat({ locationId: loc.id, serviceId: svc.id, ...ewma(prev, svc.minutes, minutes) });
    });
  }

  async noShow(slug: string, ticketId: string, version: number, now: number) {
    return this.transition(slug, ticketId, version, ["notified"], (t, loc) => {
      const left = Math.ceil(((t.notifiedAt ?? 0) + loc.arriveWithinMin * MIN - now) / MIN);
      if (left > 0) throw new QueueError("BAD_REQUEST", `${t.code} was told ${loc.arriveWithinMin} minutes and still has ${left}`);
      return { status: "no_show", finishedAt: now, phone: null };
    });
  }

  async setStaff(slug: string, staffOnDuty: number) {
    const { id } = await this.location(slug);
    await this.change(id, (repo, loc) => repo.saveLocation({ ...loc, staffOnDuty: Math.max(1, Math.min(staffOnDuty, 20)) }));
  }

  async setOpen(slug: string, open: boolean) {
    const { id } = await this.location(slug);
    await this.change(id, (repo, loc) => repo.saveLocation({ ...loc, open }));
  }

  /**
   * Closes visits nobody closed, so yesterday's last customer isn't first in line today and their
   * phone number isn't kept. They don't count towards the average service time.
   */
  async closeForgotten(now: number): Promise<number> {
    const forgotten = await this.repo.listForgotten(now - FORGOTTEN_MS);
    for (const { id, locationId } of forgotten) {
      await this.change(locationId, async (repo) => {
        const t = await repo.getTicket(id);
        if (!t || !OPEN.includes(t.status)) return;
        await repo.updateTicket(t.id, t.version, { status: t.status === "serving" ? "done" : "left", finishedAt: now, phone: null });
      });
    }
    return forgotten.length;
  }
}
