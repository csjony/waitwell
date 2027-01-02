// The demo's "server": the real router and queue, running in the browser on a store kept in
// localStorage and shared between the dashboard and the widget through a BroadcastChannel.
// Nothing leaves the browser.

import { unstable_localLink, type TRPCLink } from "@trpc/client";
import {
  type AppRouter, type Context, DEMO_LOCATION, DEMO_PIN, type Location, MemoryRepo, Queue, appRouter, pinHash,
  dayStart as startOfDay, localDay, randomId, sha256, verifyStaff, type Repo,
} from "@waitwell/core";

const KEY = "waitwell-demo-v3";
const SECRET = "demo-only-staff-secret";
const MIN = 60_000;
// The shop's clock stops while nobody is looking: after a break the queue is as you left it, so nobody has been
// "68 min in the chair" when you come back. After a long break the day starts again.
const BREAK = 5 * MIN;
const STALE = 240 * MIN;
const TZ = DEMO_LOCATION.timezone;
const TICKET_TIMES = ["joinedAt", "notifiedAt", "startedAt", "finishedAt", "queueKey"] as const;

class SharedRepo extends MemoryRepo {
  private channel = new BroadcastChannel(KEY);
  onRemoteChange: () => void = () => {};

  constructor() {
    super();
    this.resume();
    this.load();
    this.channel.onmessage = () => {
      this.load();
      this.onRemoteChange();
    };
    // Someone is here while they move, type or press; five quiet minutes count as a break.
    let last = 0;
    const here = () => {
      if (document.hidden || Date.now() - last < 5000) return;
      last = Date.now();
      if (this.resume()) {
        this.load();
        this.channel.postMessage("changed");
        this.onRemoteChange();
      }
    };
    for (const e of ["pointermove", "pointerdown", "keydown", "scroll"]) addEventListener(e, here, { passive: true });
    document.addEventListener("visibilitychange", here);
  }
  /** Takes the time nobody was here out of the queue. True when that changed anything. */
  private resume() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const now = Date.now();
    const s = JSON.parse(raw);
    const away = now - (s.seenAt ?? s.savedAt);
    s.seenAt = now;
    const newDay = localDay(now, TZ) !== localDay(now - away, TZ);
    if (!(away < STALE) || (newDay && away > BREAK)) {
      localStorage.removeItem(KEY);
      return false;
    }
    if (away > BREAK) {
      for (const [, t] of s.tickets) for (const k of TICKET_TIMES) if (t[k]) t[k] += away;
      for (const m of s.outbox) m.createdAt += away;
    }
    localStorage.setItem(KEY, JSON.stringify(s));
    return away > BREAK;
  }
  private load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    this.locations = new Map(s.locations);
    this.tickets = new Map(s.tickets);
    this.stats = new Map(s.stats);
    this.outbox = s.outbox;
    this.counters = new Map(s.counters);
  }
  save() {
    localStorage.setItem(KEY, JSON.stringify({
      seenAt: Date.now(),
      locations: [...this.locations], tickets: [...this.tickets], stats: [...this.stats], outbox: this.outbox, counters: [...this.counters],
    }));
    this.channel.postMessage("changed");
  }
  // The staff board and the phone are two pages on one store, so a change holds a lock between them.
  override exclusive<T>(locationId: string, fn: (repo: Repo) => Promise<T>): Promise<T> {
    const run = () => super.exclusive(locationId, fn);
    return navigator.locks ? (navigator.locks.request(KEY, run) as Promise<T>) : run();
  }
  // Read fresh before each call so two frames never act on stale state.
  override async getTicket(id: string) { this.load(); return super.getTicket(id); }
  override async getLocation(slug: string) { this.load(); return super.getLocation(slug); }
  override async insertTicket(t: Parameters<MemoryRepo["insertTicket"]>[0]) { this.load(); await super.insertTicket(t); this.save(); }
  override async updateTicket(id: string, v: number, p: Parameters<MemoryRepo["updateTicket"]>[2]) {
    this.load();
    const r = await super.updateTicket(id, v, p);
    this.save();
    return r;
  }
  override async nextCode(l: string, d: string) { this.load(); const n = await super.nextCode(l, d); this.save(); return n; }
  override async saveStat(s: Parameters<MemoryRepo["saveStat"]>[0]) { this.load(); await super.saveStat(s); this.save(); }
  override async addOutbox(m: Parameters<MemoryRepo["addOutbox"]>[0]) { this.load(); await super.addOutbox(m); this.save(); }
  override async saveLocation(l: Location) { this.load(); await super.saveLocation(l); this.save(); }
}

const NAMES = ["Marta", "Tomás", "Inês", "Duarte", "Leonor", "Rafael", "Beatriz", "Gonçalo", "Carolina", "Afonso", "Sofia", "Miguel"];

async function seed(repo: SharedRepo, queue: Queue) {
  const now = Date.now();
  await repo.saveLocation(structuredClone(DEMO_LOCATION));
  const visits: [string, string, number, "serving" | "waiting", boolean][] = [
    ["Marta", "cut", 22, "serving", false],
    ["Tomás", "beard", 9, "serving", false],
    ["Inês", "cut", 14, "waiting", true],
    ["Duarte", "kids", 11, "waiting", false],
    ["Leonor", "cut", 6, "waiting", true],
    ["Rafael", "beard", 2, "waiting", false],
  ];
  // Earlier today: people already served (and one who never came back), so the day's numbers
  // aren't empty. Each is [name, service, joined minutes ago, waited, in the chair, how it ended].
  const earlier: [string, string, number, number, number, "done" | "no_show"][] = [
    ["Beatriz", "cut", 205, 12, 31, "done"],
    ["Gonçalo", "beard", 190, 18, 14, "done"],
    ["Carolina", "kids", 168, 15, 22, "done"],
    ["Afonso", "cut", 150, 21, 29, "done"],
    ["Sofia", "cut", 128, 0, 0, "no_show"],
    ["Miguel", "beard", 112, 19, 16, "done"],
    ["João", "cut", 96, 24, 30, "done"],
    ["Pedro", "kids", 74, 20, 20, "done"],
  ];
  const dayStart = startOfDay(now, TZ);
  let n = 0;
  for (const [name, serviceId, ago, waited, chair, status] of earlier) {
    const joinedAt = now - ago * MIN;
    if (joinedAt < dayStart) continue;
    n++;
    const secret = `demo-secret-e${n}-xxxxxxxxxxx`;
    await repo.insertTicket({
      id: randomId(), locationId: DEMO_LOCATION.id, code: `A${n}`, name, partySize: 1, serviceId,
      phone: null, smsConsent: false, status, joinedAt,
      notifiedAt: status === "no_show" ? joinedAt + 20 * MIN : null,
      startedAt: status === "done" ? joinedAt + waited * MIN : null,
      finishedAt: status === "done" ? joinedAt + (waited + chair) * MIN : joinedAt + 30 * MIN,
      queueKey: joinedAt, lateCount: 0, secretHash: await sha256(secret), idempotencyKey: `seed-e${n}`, version: 1,
    });
  }
  for (const [i, [name, serviceId, ago, status, sms]] of visits.entries()) {
    const secret = `demo-secret-${i}-xxxxxxxxxxxx`;
    await repo.insertTicket({
      id: randomId(), locationId: DEMO_LOCATION.id, code: `A${n + i + 1}`, name, partySize: 1, serviceId,
      phone: sms ? `+44 7700 9004${i}${i}` : null, smsConsent: sms, status, joinedAt: now - ago * MIN - 15 * MIN,
      notifiedAt: null, startedAt: status === "serving" ? now - ago * MIN : null, finishedAt: null,
      queueKey: now - ago * MIN - 15 * MIN, lateCount: 0, secretHash: await sha256(secret), idempotencyKey: `seed-${i}`, version: 1,
    });
  }
  repo.counters.set(`${DEMO_LOCATION.id}:${localDay(now, TZ)}`, n + visits.length);
  repo.save();
  void queue;
}

export interface Demo {
  link: TRPCLink<AppRouter>;
  /** Simulates a walk-in joining from their phone. */
  walkIn(): Promise<void>;
  reset(): Promise<void>;
  pin: string;
}

let instance: Promise<Demo> | null = null;

export function demo(): Promise<Demo> {
  instance ??= (async () => {
    const repo = new SharedRepo();
    const queue = new Queue(repo);
    repo.onRemoteChange = () => queue.events.emit(DEMO_LOCATION.id);
    if (!(await repo.getLocation(DEMO_LOCATION.slug))) await seed(repo, queue);
    const pins = { [DEMO_LOCATION.slug]: await pinHash(DEMO_LOCATION.slug, DEMO_PIN) };
    const link = unstable_localLink<AppRouter>({
      router: appRouter,
      createContext: async (): Promise<Context> => {
        const token = sessionStorage.getItem("waitwell-staff-token");
        const staff = token ? await verifyStaff(token, SECRET, Date.now()) : null;
        return { queue, now: Date.now, deviceKey: `demo-${Math.random()}`, staff, staffSecret: SECRET, staffPinHashes: pins };
      },
    });
    return {
      link,
      pin: DEMO_PIN,
      async walkIn() {
        const name = NAMES[Math.floor(Math.random() * NAMES.length)]!;
        const svc = ["cut", "cut", "beard", "kids"][Math.floor(Math.random() * 4)]!;
        await queue.join({ slug: DEMO_LOCATION.slug, name, serviceId: svc, partySize: 1, smsConsent: false, idempotencyKey: randomId() }, `walkin-${randomId()}`, Date.now());
      },
      async reset() {
        localStorage.removeItem(KEY);
        repo.locations.clear(); repo.tickets.clear(); repo.stats.clear(); repo.outbox = []; repo.counters.clear();
        await seed(repo, queue);
        queue.events.emit(DEMO_LOCATION.id);
      },
    };
  })();
  return instance;
}
