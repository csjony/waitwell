import { type Location, OPEN, type OutboxMessage, type ServiceStat, type Ticket, type TicketStatus } from "./types.js";

/** Storage the queue needs. The API uses PostgreSQL; the demo and tests use memory. */
export interface Repo {
  getLocation(slug: string): Promise<Location | null>;
  getLocationById(id: string): Promise<Location | null>;
  saveLocation(loc: Location): Promise<void>;
  /**
   * Runs one change to a location at a time. Rules that look at the whole line before they write
   * (is a chair free? what's the next number?) stay true when two people press at once. In
   * PostgreSQL it is also one transaction: everything in `fn` is stored, or nothing is.
   */
  exclusive<T>(locationId: string, fn: (repo: Repo) => Promise<T>): Promise<T>;
  listTickets(locationId: string, statuses: readonly TicketStatus[], since?: number): Promise<Ticket[]>;
  /** Tickets still open that were joined before a moment, at any location. */
  listForgotten(before: number): Promise<Ticket[]>;
  getTicket(id: string): Promise<Ticket | null>;
  findByIdempotencyKey(locationId: string, key: string): Promise<Ticket | null>;
  insertTicket(t: Ticket): Promise<void>;
  /** Applies the patch only if the stored version matches; returns the new ticket or null on conflict. */
  updateTicket(id: string, version: number, patch: Partial<Ticket>): Promise<Ticket | null>;
  nextCode(locationId: string, day: string): Promise<number>;
  getStats(locationId: string): Promise<ServiceStat[]>;
  saveStat(stat: ServiceStat): Promise<void>;
  addOutbox(m: OutboxMessage): Promise<void>;
  /** The latest texts to one location's customers, newest first. */
  listOutbox(locationId: string, since: number, limit: number): Promise<OutboxMessage[]>;
}

export class MemoryRepo implements Repo {
  locations = new Map<string, Location>();
  tickets = new Map<string, Ticket>();
  stats = new Map<string, ServiceStat>();
  outbox: OutboxMessage[] = [];
  counters = new Map<string, number>();
  private turns = new Map<string, Promise<unknown>>();

  exclusive<T>(locationId: string, fn: (repo: Repo) => Promise<T>): Promise<T> {
    const turn = (this.turns.get(locationId) ?? Promise.resolve()).then(() => fn(this));
    this.turns.set(locationId, turn.catch(() => {}));
    return turn;
  }
  async getLocation(slug: string) {
    return structuredClone([...this.locations.values()].find((l) => l.slug === slug) ?? null);
  }
  async getLocationById(id: string) {
    const l = this.locations.get(id);
    return l ? structuredClone(l) : null;
  }
  async saveLocation(loc: Location) {
    this.locations.set(loc.id, structuredClone(loc));
  }
  async listTickets(locationId: string, statuses: readonly TicketStatus[], since = 0) {
    return [...this.tickets.values()]
      .filter((t) => t.locationId === locationId && statuses.includes(t.status) && t.joinedAt >= since)
      .map((t) => structuredClone(t));
  }
  async listForgotten(before: number) {
    return [...this.tickets.values()].filter((t) => OPEN.includes(t.status) && t.joinedAt < before).map((t) => structuredClone(t));
  }
  async getTicket(id: string) {
    const t = this.tickets.get(id);
    return t ? structuredClone(t) : null;
  }
  async findByIdempotencyKey(locationId: string, key: string) {
    const t = [...this.tickets.values()].find((x) => x.locationId === locationId && x.idempotencyKey === key);
    return t ? structuredClone(t) : null;
  }
  async insertTicket(t: Ticket) {
    this.tickets.set(t.id, structuredClone(t));
  }
  async updateTicket(id: string, version: number, patch: Partial<Ticket>) {
    const t = this.tickets.get(id);
    if (!t || t.version !== version) return null;
    const next = { ...t, ...patch, version: version + 1 };
    this.tickets.set(id, next);
    return structuredClone(next);
  }
  async nextCode(locationId: string, day: string) {
    const k = `${locationId}:${day}`;
    const n = (this.counters.get(k) ?? 0) + 1;
    this.counters.set(k, n);
    return n;
  }
  async getStats(locationId: string) {
    return [...this.stats.values()].filter((s) => s.locationId === locationId).map((s) => ({ ...s }));
  }
  async saveStat(stat: ServiceStat) {
    this.stats.set(`${stat.locationId}:${stat.serviceId}`, { ...stat });
  }
  async addOutbox(m: OutboxMessage) {
    this.outbox.push({ ...m });
  }
  async listOutbox(locationId: string, since: number, limit: number) {
    return this.outbox
      .filter((m) => m.createdAt >= since && this.tickets.get(m.ticketId)?.locationId === locationId)
      .slice(-limit)
      .reverse()
      .map((m) => ({ ...m }));
  }
}
