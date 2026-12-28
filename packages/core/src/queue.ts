import { randomId, randomToken, sameDigest, sha256 } from "./crypto.js";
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

/** Joins per device, so one person can't flood the line. */
export class RateLimiter {
  private hits = new Map<string, number[]>();
  constructor(private limit = 5, private windowMs = 10 * MIN) {}
  take(key: string, now: number): boolean {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    return true;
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
    readonly limiter = new RateLimiter(),
  ) {}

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

  async join(input: JoinInput, deviceKey: string, now: number): Promise<{ ticket: PublicTicket; secret: string }> {
    const loc = await this.location(input.slug);
    const existing = await this.repo.findByIdempotencyKey(loc.id, input.idempotencyKey);
    if (existing) throw new QueueError("CONFLICT", "Already joined with this request; use the link you were given");
    if (!loc.open) throw new QueueError("CLOSED", `${loc.name} isn't taking walk-ins right now`);
    if (!loc.services.some((s) => s.id === input.serviceId)) throw new QueueError("BAD_REQUEST", "Unknown service");
    if (input.smsConsent && !input.phone) throw new QueueError("BAD_REQUEST", "Add a phone number to get a text");
    if (!this.limiter.take(`${loc.id}:${deviceKey}`, now)) {
      throw new QueueError("TOO_MANY_REQUESTS", "Too many joins from this device; try again in a few minutes");
    }
    const day = new Date(now).toISOString().slice(0, 10);
    const n = await this.repo.nextCode(loc.id, day);
    const secret = randomToken();
    const ticket: Ticket = {
      id: randomId(), locationId: loc.id, code: `A${n}`, name: input.name, partySize: input.partySize,
      serviceId: input.serviceId, phone: input.smsConsent ? (input.phone ?? null) : null, smsConsent: input.smsConsent,
      status: "waiting", joinedAt: now, notifiedAt: null, startedAt: null, finishedAt: null, queueKey: now,
      lateCount: 0, secretHash: await sha256(secret), idempotencyKey: input.idempotencyKey, version: 1,
    };
    await this.repo.insertTicket(ticket);
    this.bus.emit(loc.id);
    return { ticket: await this.publicTicket(loc, ticket, now), secret };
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

  async runLate(ticketId: string, secret: string, now: number): Promise<PublicTicket> {
    const { loc, t } = await this.customerTicket(ticketId, secret);
    if (t.status !== "waiting") throw new QueueError("BAD_REQUEST", "You can only push back while waiting");
    if (t.lateCount >= MAX_LATE) throw new QueueError("BAD_REQUEST", "You've already pushed back twice");
    const next = await this.repo.updateTicket(t.id, t.version, {
      queueKey: Math.max(t.queueKey, now) + LATE_PUSH_MIN * MIN, lateCount: t.lateCount + 1,
    });
    if (!next) throw new QueueError("CONFLICT", "Your ticket just changed; refresh and try again");
    this.bus.emit(loc.id);
    return this.publicTicket(loc, next, now);
  }

  async leave(ticketId: string, secret: string, now: number): Promise<PublicTicket> {
    const { loc, t } = await this.customerTicket(ticketId, secret);
    if (!ACTIVE.includes(t.status)) throw new QueueError("BAD_REQUEST", "This ticket is no longer in the line");
    const next = await this.repo.updateTicket(t.id, t.version, { status: "left", finishedAt: now, phone: null });
    if (!next) throw new QueueError("CONFLICT", "Your ticket just changed; refresh and try again");
    this.bus.emit(loc.id);
    return this.publicTicket(loc, next, now);
  }

  private async publicTicket(loc: Location, t: Ticket, now: number): Promise<PublicTicket> {
    const open = await this.repo.listTickets(loc.id, OPEN);
    const est = estimate(loc, open, await this.repo.getStats(loc.id), now).find((e) => e.ticketId === t.id);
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
    const dayStart = new Date(now).setUTCHours(0, 0, 0, 0);
    const open = await this.repo.listTickets(loc.id, OPEN);
    const closed = await this.repo.listTickets(loc.id, ["done", "no_show", "left"], dayStart);
    const stats = await this.repo.getStats(loc.id);
    const est = new Map(estimate(loc, open, stats, now).map((e) => [e.ticketId, e]));
    const svcName = (id: string) => loc.services.find((s) => s.id === id)?.name ?? id;
    const done = closed.filter((t) => t.status === "done" && t.startedAt);
    const outbox = (await this.repo.listOutbox()).filter((m) => m.createdAt >= dayStart).slice(-8).reverse();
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

  private async staffTicket(slug: string, ticketId: string): Promise<{ loc: Location; t: Ticket }> {
    const loc = await this.location(slug);
    const t = await this.repo.getTicket(ticketId);
    if (!t || t.locationId !== loc.id) throw new QueueError("NOT_FOUND", "Ticket not found");
    return { loc, t };
  }

  private async transition(
    slug: string, ticketId: string, version: number, from: TicketStatus[], patch: (t: Ticket) => Partial<Ticket>,
  ): Promise<{ loc: Location; before: Ticket; after: Ticket }> {
    const { loc, t } = await this.staffTicket(slug, ticketId);
    if (t.version !== version) throw new QueueError("CONFLICT", `${t.code} was just changed by someone else`);
    if (!from.includes(t.status)) throw new QueueError("BAD_REQUEST", `${t.code} is ${t.status.replace("_", " ")}`);
    const after = await this.repo.updateTicket(t.id, version, patch(t));
    if (!after) throw new QueueError("CONFLICT", `${t.code} was just changed by someone else`);
    this.bus.emit(loc.id);
    return { loc, before: t, after };
  }

  async notify(slug: string, ticketId: string, version: number, now: number) {
    const { loc, after } = await this.transition(slug, ticketId, version, ["waiting"], () => ({ status: "notified", notifiedAt: now }));
    if (after.smsConsent && after.phone) {
      await this.repo.addOutbox({
        id: randomId(), ticketId: after.id, channel: "sms", to: after.phone, createdAt: now,
        body: `${loc.name}: ${after.name}, you're next (${after.code}). Please come in within ${loc.arriveWithinMin} minutes.`,
      });
    }
    return after.version;
  }

  async start(slug: string, ticketId: string, version: number, now: number) {
    const { loc } = await this.staffTicket(slug, ticketId);
    const serving = (await this.repo.listTickets(loc.id, ["serving"])).length;
    if (serving >= loc.staffOnDuty) {
      throw new QueueError("BAD_REQUEST", `All ${loc.staffOnDuty} staff are busy; finish someone or add staff first`);
    }
    return (await this.transition(slug, ticketId, version, ["waiting", "notified"], () => ({ status: "serving", startedAt: now }))).after.version;
  }

  async finish(slug: string, ticketId: string, version: number, now: number) {
    const { loc, after } = await this.transition(slug, ticketId, version, ["serving"], () => ({ status: "done", finishedAt: now, phone: null }));
    const svc = loc.services.find((s) => s.id === after.serviceId);
    if (svc && after.startedAt) {
      const stats = await this.repo.getStats(loc.id);
      const prev = stats.find((s) => s.serviceId === svc.id);
      const minutes = (now - after.startedAt) / MIN / (1 + 0.25 * (after.partySize - 1));
      await this.repo.saveStat({ locationId: loc.id, serviceId: svc.id, ...ewma(prev, svc.minutes, minutes) });
      this.bus.emit(loc.id);
    }
    return after.version;
  }

  async noShow(slug: string, ticketId: string, version: number, now: number) {
    return (await this.transition(slug, ticketId, version, ["notified"], () => ({ status: "no_show", finishedAt: now, phone: null }))).after.version;
  }

  async setStaff(slug: string, staffOnDuty: number) {
    const loc = await this.location(slug);
    await this.repo.saveLocation({ ...loc, staffOnDuty: Math.max(1, Math.min(staffOnDuty, 20)) });
    this.bus.emit(loc.id);
  }

  async setOpen(slug: string, open: boolean) {
    const loc = await this.location(slug);
    await this.repo.saveLocation({ ...loc, open });
    this.bus.emit(loc.id);
  }
}
