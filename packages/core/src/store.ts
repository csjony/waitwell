import type { Location, OutboxMessage, ServiceStat, Ticket, TicketStatus } from "./types.js";

/** Storage the queue needs. The API uses PostgreSQL; the demo and tests use memory. */
export interface Repo {
  getLocation(slug: string): Promise<Location | null>;
  getLocationById(id: string): Promise<Location | null>;
  saveLocation(loc: Location): Promise<void>;
  listTickets(locationId: string, statuses: readonly TicketStatus[], since?: number): Promise<Ticket[]>;
  getTicket(id: string): Promise<Ticket | null>;
  findByIdempotencyKey(locationId: string, key: string): Promise<Ticket | null>;
  insertTicket(t: Ticket): Promise<void>;
  /** Applies the patch only if the stored version matches; returns the new ticket or null on conflict. */
  updateTicket(id: string, version: number, patch: Partial<Ticket>): Promise<Ticket | null>;
  nextCode(locationId: string, day: string): Promise<number>;
  getStats(locationId: string): Promise<ServiceStat[]>;
  saveStat(stat: ServiceStat): Promise<void>;
  addOutbox(m: OutboxMessage): Promise<void>;
  listOutbox(ticketId?: string): Promise<OutboxMessage[]>;
}

export class MemoryRepo implements Repo {
  locations = new Map<string, Location>();
  tickets = new Map<string, Ticket>();
  stats = new Map<string, ServiceStat>();
  outbox: OutboxMessage[] = [];
  counters = new Map<string, number>();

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
  async listOutbox(ticketId?: string) {
    return this.outbox.filter((m) => !ticketId || m.ticketId === ticketId).map((m) => ({ ...m }));
  }
}
