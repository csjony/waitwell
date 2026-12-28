import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Location, OutboxMessage, Repo, ServiceStat, Ticket, TicketStatus } from "@waitwell/core";
import pg from "pg";

const COLS: Record<keyof Ticket, string> = {
  id: "id", locationId: "location_id", code: "code", name: "name", partySize: "party_size", serviceId: "service_id",
  phone: "phone", smsConsent: "sms_consent", status: "status", joinedAt: "joined_at", notifiedAt: "notified_at",
  startedAt: "started_at", finishedAt: "finished_at", queueKey: "queue_key", lateCount: "late_count",
  secretHash: "secret_hash", idempotencyKey: "idempotency_key", version: "version",
};
const NUMERIC = new Set(["joined_at", "notified_at", "started_at", "finished_at", "queue_key"]);

function toTicket(r: Record<string, unknown>): Ticket {
  const t: Record<string, unknown> = {};
  for (const [k, col] of Object.entries(COLS)) {
    const v = r[col];
    t[k] = NUMERIC.has(col) && v != null ? Number(v) : v;
  }
  return t as unknown as Ticket;
}

function toLocation(r: Record<string, any>): Location {
  return {
    id: r.id, slug: r.slug, name: r.name, timezone: r.timezone, services: r.services, staffOnDuty: r.staff_on_duty,
    open: r.open, arriveWithinMin: r.arrive_within_min,
  };
}

/** Applies migrations/NNN_*.sql in order, once each, inside a transaction with an advisory lock. */
export async function migrate(pool: pg.Pool, dir: string): Promise<string[]> {
  const c = await pool.connect();
  try {
    await c.query("begin");
    await c.query("select pg_advisory_xact_lock(424242)");
    await c.query("create table if not exists schema_migrations (name text primary key, applied_at timestamptz default now())");
    const done = new Set((await c.query("select name from schema_migrations")).rows.map((r) => r.name));
    const applied: string[] = [];
    for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
      if (done.has(f)) continue;
      await c.query(readFileSync(join(dir, f), "utf8"));
      await c.query("insert into schema_migrations (name) values ($1)", [f]);
      applied.push(f);
    }
    await c.query("commit");
    return applied;
  } catch (e) {
    await c.query("rollback");
    throw e;
  } finally {
    c.release();
  }
}

export class PgRepo implements Repo {
  constructor(private pool: pg.Pool) {}

  async getLocation(slug: string) {
    const r = await this.pool.query("select * from locations where slug = $1", [slug]);
    return r.rows[0] ? toLocation(r.rows[0]) : null;
  }
  async getLocationById(id: string) {
    const r = await this.pool.query("select * from locations where id = $1", [id]);
    return r.rows[0] ? toLocation(r.rows[0]) : null;
  }
  async saveLocation(l: Location) {
    await this.pool.query(
      `insert into locations (id, slug, name, timezone, services, staff_on_duty, open, arrive_within_min)
       values ($1,$2,$3,$4,$5,$6,$7,$8)
       on conflict (id) do update set slug = $2, name = $3, timezone = $4, services = $5, staff_on_duty = $6,
         open = $7, arrive_within_min = $8`,
      [l.id, l.slug, l.name, l.timezone, JSON.stringify(l.services), l.staffOnDuty, l.open, l.arriveWithinMin],
    );
  }
  async listTickets(locationId: string, statuses: readonly TicketStatus[], since = 0) {
    const r = await this.pool.query(
      "select * from tickets where location_id = $1 and status = any($2) and joined_at >= $3",
      [locationId, statuses, since],
    );
    return r.rows.map(toTicket);
  }
  async getTicket(id: string) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
    const r = await this.pool.query("select * from tickets where id = $1", [id]);
    return r.rows[0] ? toTicket(r.rows[0]) : null;
  }
  async findByIdempotencyKey(locationId: string, key: string) {
    const r = await this.pool.query("select * from tickets where location_id = $1 and idempotency_key = $2", [locationId, key]);
    return r.rows[0] ? toTicket(r.rows[0]) : null;
  }
  async insertTicket(t: Ticket) {
    const keys = Object.keys(COLS) as (keyof Ticket)[];
    await this.pool.query(
      `insert into tickets (${keys.map((k) => COLS[k]).join(", ")}) values (${keys.map((_, i) => `$${i + 1}`).join(", ")})`,
      keys.map((k) => t[k]),
    );
  }
  async updateTicket(id: string, version: number, patch: Partial<Ticket>) {
    const entries = Object.entries(patch).filter(([k]) => k !== "id" && k !== "version" && k in COLS) as [keyof Ticket, unknown][];
    const sets = entries.map(([k], i) => `${COLS[k]} = $${i + 3}`);
    // The version check makes concurrent staff actions safe: the second writer updates no row.
    const r = await this.pool.query(
      `update tickets set ${[...sets, "version = version + 1"].join(", ")} where id = $1 and version = $2 returning *`,
      [id, version, ...entries.map(([, v]) => v)],
    );
    return r.rows[0] ? toTicket(r.rows[0]) : null;
  }
  async nextCode(locationId: string, day: string) {
    const r = await this.pool.query(
      `insert into code_counters (location_id, day, n) values ($1, $2, 1)
       on conflict (location_id, day) do update set n = code_counters.n + 1 returning n`,
      [locationId, day],
    );
    return r.rows[0].n as number;
  }
  async getStats(locationId: string) {
    const r = await this.pool.query("select * from service_stats where location_id = $1", [locationId]);
    return r.rows.map((x): ServiceStat => ({ locationId: x.location_id, serviceId: x.service_id, avgMinutes: x.avg_minutes, samples: x.samples }));
  }
  async saveStat(s: ServiceStat) {
    await this.pool.query(
      `insert into service_stats values ($1, $2, $3, $4)
       on conflict (location_id, service_id) do update set avg_minutes = $3, samples = $4`,
      [s.locationId, s.serviceId, s.avgMinutes, s.samples],
    );
  }
  async addOutbox(m: OutboxMessage) {
    await this.pool.query(
      "insert into outbox (id, ticket_id, channel, to_addr, body, created_at) values ($1,$2,$3,$4,$5,$6)",
      [m.id, m.ticketId, m.channel, m.to, m.body, m.createdAt],
    );
  }
  async listOutbox(ticketId?: string) {
    const r = await this.pool.query(
      "select * from outbox where ($1::uuid is null or ticket_id = $1) order by created_at",
      [ticketId ?? null],
    );
    return r.rows.map((x): OutboxMessage => ({
      id: x.id, ticketId: x.ticket_id, channel: x.channel, to: x.to_addr, body: x.body, createdAt: Number(x.created_at),
    }));
  }

  /**
   * "Sends" pending texts. This project has no SMS provider, so sending is a log line; the point
   * is that the full number is wiped from the outbox the moment the message is handed off.
   */
  async drainOutbox(now: number, send: (to: string, body: string) => Promise<void>): Promise<number> {
    const r = await this.pool.query("select id, to_addr, body from outbox where sent_at is null order by created_at limit 50");
    for (const m of r.rows) {
      await send(m.to_addr, m.body);
      await this.pool.query("update outbox set sent_at = $2, to_addr = '••' || right(to_addr, 2) where id = $1", [m.id, now]);
    }
    return r.rowCount ?? 0;
  }
}
