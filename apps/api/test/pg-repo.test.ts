import { fileURLToPath } from "node:url";
import { DEMO_LOCATION, type Ticket } from "@waitwell/core";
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
    expect(await migrate(pool, MIGRATIONS)).toEqual(["001_init.sql"]);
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
    const t = ticket();
    await repo.insertTicket(t);
    await repo.addOutbox({ id: crypto.randomUUID(), ticketId: t.id, channel: "sms", to: "+447700900678", body: "You're next", createdAt: 5 });
    const sent: string[] = [];
    expect(await repo.drainOutbox(6, async (to) => void sent.push(to))).toBe(1);
    expect(sent).toEqual(["+447700900678"]);
    expect((await repo.listOutbox(t.id))[0]!.to).toBe("••78");
  });
});
