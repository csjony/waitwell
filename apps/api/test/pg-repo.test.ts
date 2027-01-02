import { fileURLToPath } from "node:url";
import { DEMO_LOCATION, Queue, type Ticket } from "@waitwell/core";
import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PgRepo, migrate } from "../src/pg-repo.js";

const DB = process.env.WAITWELL_TEST_DATABASE_URL;
const MIGRATIONS = fileURLToPath(new URL("../migrations", import.meta.url));

describe.skipIf(!DB)("PgRepo on PostgreSQL", () => {
  let pool: pg.Pool;
  let repo: PgRepo;
  const ticket = (over: Partial<Ticket> = {}): Ticket => ({
    id: crypto.randomUUID(), locationId: DEMO_LOCATION.id, code: "A1", name: "Ana", partySize: 1, serviceId: "cut",
    phone: "+447700900678", smsConsent: true, status: "waiting", joinedAt: 1, notifiedAt: null, startedAt: null,
    finishedAt: null, queueKey: 1, lateCount: 0, secretHash: "x", idempotencyKey: crypto.randomUUID(), version: 1, ...over,
  });

  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: DB });
    await pool.query("drop schema public cascade; create schema public");
    expect(await migrate(pool, MIGRATIONS)).toEqual(["001_init.sql", "002_outbox_retries.sql"]);
    expect(await migrate(pool, MIGRATIONS)).toEqual([]); // idempotent
    repo = new PgRepo(pool);
    await repo.saveLocation(DEMO_LOCATION);
  });
  afterAll(async () => pool?.end());

  it("lets exactly one of two concurrent updates win", async () => {
    const t = ticket();
    await repo.insertTicket(t);
    const results = await Promise.all([
      repo.updateTicket(t.id, 1, { status: "notified" }),
      repo.updateTicket(t.id, 1, { status: "serving" }),
    ]);
    expect(results.filter(Boolean)).toHaveLength(1);
    expect((await repo.getTicket(t.id))!.version).toBe(2);
  });

  it("hands out unique ticket numbers under concurrency", async () => {
    const codes = await Promise.all(Array.from({ length: 20 }, () => repo.nextCode(DEMO_LOCATION.id, "2026-12-14")));
    expect([...codes].sort((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });

  it("refuses to keep a phone number on a closed ticket", async () => {
    const t = ticket();
    await repo.insertTicket(t);
    await expect(repo.updateTicket(t.id, 1, { status: "done" })).rejects.toThrow(/phone_only_while_open/);
    expect(await repo.updateTicket(t.id, 1, { status: "done", phone: null })).toMatchObject({ status: "done", phone: null });
  });

  it("wipes the full number from the outbox once a text is handed off", async () => {
    const t = ticket({ status: "notified" });
    await repo.insertTicket(t);
    await repo.addOutbox({ id: crypto.randomUUID(), ticketId: t.id, channel: "sms", to: "+447700900678", body: "You're next", createdAt: 5 });
    const sent: string[] = [];
    expect(await repo.drainOutbox(6, async (to) => void sent.push(to))).toBe(1);
    expect(sent).toEqual(["+447700900678"]);
    expect((await repo.listOutbox(DEMO_LOCATION.id, 0, 8))[0]!.to).toBe("••78");
  });

  const text = (t: Ticket) => ({ id: crypto.randomUUID(), ticketId: t.id, channel: "sms" as const, to: "+447700900999", body: "You're next", createdAt: 5 });

  it("tries a failing text again later, gives up after five, and lets the others through", async () => {
    await pool.query("delete from outbox");
    const [bad, good] = [ticket({ status: "notified" }), ticket({ status: "notified" })];
    for (const t of [bad, good]) await repo.insertTicket(t);
    await repo.addOutbox({ ...text(bad), to: "+440000000000" });
    await repo.addOutbox(text(good));
    const send = async (to: string) => { if (to === "+440000000000") throw new Error("no such number"); };
    let now = 10;
    expect(await repo.drainOutbox(now, send)).toBe(1);
    expect(await repo.drainOutbox(now, send)).toBe(0); // not due again yet
    for (let i = 0; i < 5; i++) await repo.drainOutbox((now += 3600_000), send);
    const row = (await pool.query("select * from outbox where ticket_id = $1", [bad.id])).rows[0];
    expect(row).toMatchObject({ attempts: 4, sent_at: null, to_addr: "••00" });
    expect(row.dropped_at).not.toBeNull();
  });

  it("sends each text once when two servers drain together, and none to someone who left", async () => {
    await pool.query("delete from outbox");
    for (let i = 0; i < 10; i++) {
      const t = ticket({ status: "notified" });
      await repo.insertTicket(t);
      await repo.addOutbox(text(t));
    }
    const gone = ticket({ status: "left", phone: null });
    await repo.insertTicket(gone);
    await repo.addOutbox({ ...text(gone), to: "+447700900555" });
    const sent: string[] = [];
    const send = async (to: string) => { await new Promise((r) => setTimeout(r, 5)); sent.push(to); };
    await Promise.all([repo.drainOutbox(20, send), repo.drainOutbox(20, send)]);
    expect(sent).toHaveLength(10);
    expect(sent).not.toContain("+447700900555");
    expect((await pool.query("select 1 from outbox where to_addr like '+%'")).rowCount).toBe(0);
  });

  it("holds the rules of the line across connections", async () => {
    await pool.query("delete from outbox; delete from tickets");
    const queue = new Queue(repo);
    const join = (i: number, key = `customer-number-${i}`) =>
      queue.join({ slug: "harbour-street", name: `C${i}`, serviceId: "cut", partySize: 1, smsConsent: false, idempotencyKey: key }, `d${i}`, Date.now());
    // Eight people, one of whom sends the same join four times at once.
    const joined = await Promise.all([...Array.from({ length: 7 }, (_, i) => join(i)), ...Array.from({ length: 4 }, () => join(9, "the-same-join-again"))]);
    expect(new Set(joined.map((j) => j.ticket.id)).size).toBe(8);
    expect(new Set(joined.map((j) => j.ticket.code)).size).toBe(8);
    const { tickets } = await queue.board("harbour-street", Date.now());
    const started = await Promise.allSettled(tickets.map((t) => queue.start("harbour-street", t.id, t.version, Date.now())));
    expect(started.filter((r) => r.status === "fulfilled")).toHaveLength(DEMO_LOCATION.staffOnDuty);
    // Two settings changed at once: both stay.
    await Promise.all([queue.setStaff("harbour-street", 5), queue.setOpen("harbour-street", false)]);
    expect(await repo.getLocation("harbour-street")).toMatchObject({ staffOnDuty: 5, open: false });
  });
});
