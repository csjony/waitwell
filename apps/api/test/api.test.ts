import { createTRPCClient, httpBatchLink, httpSubscriptionLink, splitLink } from "@trpc/client";
import type { AppRouter } from "@waitwell/core";
import { EventSource } from "eventsource";
import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { INestApplication } from "@nestjs/common";

const DB = process.env.WAITWELL_TEST_DATABASE_URL;
let app: INestApplication;
let base: string;

function client(token?: string) {
  return createTRPCClient<AppRouter>({
    links: [
      splitLink({
        condition: (op) => op.type === "subscription",
        true: httpSubscriptionLink({ url: `${base}/trpc`, EventSource, connectionParams: () => (token ? { token } : {}) }),
        false: httpBatchLink({ url: `${base}/trpc`, headers: () => (token ? { authorization: `Bearer ${token}` } : {}) }),
      }),
    ],
  });
}

beforeAll(async () => {
  if (DB) {
    const p = new pg.Pool({ connectionString: DB });
    const name = (await p.query("select current_database() d")).rows[0].d as string;
    if (!name.includes("test")) throw new Error(`Refusing to wipe ${name}: the test database's name must contain "test"`);
    await p.query("drop schema public cascade; create schema public");
    await p.end();
    process.env.DATABASE_URL = DB;
  } else {
    delete process.env.DATABASE_URL;
  }
  process.env.WAITWELL_STAFF_PINS = "harbour-street:2468";
  const { createApp } = await import("../src/app.js");
  app = await createApp();
  await app.listen(0);
  base = (await app.getUrl()).replace("[::1]", "localhost");
});

afterAll(async () => {
  await app?.close();
});

describe(`the API (${DB ? "PostgreSQL" : "in-memory"})`, () => {
  it("answers health and readiness", async () => {
    expect(await (await fetch(`${base}/health`)).json()).toEqual({ ok: true });
    expect((await (await fetch(`${base}/ready`)).json()).store).toBe(DB ? "postgres" : "memory");
  });

  it("sends security headers and allows the widget from any origin without credentials", async () => {
    const r = await fetch(`${base}/trpc/location.get?input=${encodeURIComponent(JSON.stringify({ slug: "harbour-street" }))}`, {
      headers: { origin: "https://some-salon.example" },
    });
    expect(r.headers.get("x-content-type-options")).toBe("nosniff");
    expect(r.headers.get("access-control-allow-origin")).toBe("https://some-salon.example");
    expect(r.headers.get("access-control-allow-credentials")).toBeNull();
  });

  it("runs a customer and a staff member through a visit, live", async () => {
    const anon = client();
    const loc = await anon.location.get.query({ slug: "harbour-street" });
    expect(loc.name).toBe("Harbour Street Barbers");

    await expect(anon.staff.board.query({ slug: "harbour-street" })).rejects.toThrow("Sign in as staff");
    await expect(anon.staff.login.mutate({ slug: "harbour-street", name: "Rui", pin: "0000" })).rejects.toThrow("Wrong");
    const { token } = await anon.staff.login.mutate({ slug: "harbour-street", name: "Rui", pin: "2468" });
    const staff = client(token);

    const boards: number[] = [];
    let resolveSecond!: () => void;
    const second = new Promise<void>((r) => (resolveSecond = r));
    const sub = staff.staff.watch.subscribe({ slug: "harbour-street" }, {
      onData: (b) => {
        boards.push(b.tickets.length);
        if (boards.length === 2) resolveSecond();
      },
    });
    await new Promise((r) => setTimeout(r, 300));

    const joined = await anon.queue.join.mutate({
      slug: "harbour-street", name: "Ana", serviceId: "cut", partySize: 1, phone: "+44 7700 900678", smsConsent: true,
      idempotencyKey: `e2e-${Date.now()}`,
    });
    await second;
    sub.unsubscribe();
    expect(boards.at(-1)).toBe(1);

    const ticketWatch: string[] = [];
    const tsub = anon.ticket.watch.subscribe({ ticketId: joined.ticket.id, secret: joined.secret }, { onData: (t) => ticketWatch.push(t.status) });
    await new Promise((r) => setTimeout(r, 300));

    const t = (await staff.staff.board.query({ slug: "harbour-street" })).tickets[0]!;
    expect(t.phoneHint).toBe("••78");
    const v = await staff.staff.notify.mutate({ slug: "harbour-street", ticketId: t.id, version: t.version });
    await new Promise((r) => setTimeout(r, 300));
    tsub.unsubscribe();
    expect(ticketWatch).toEqual(["waiting", "notified"]);

    // The staff token in a header that isn't one: signed out, not a server error.
    await expect(client("not.a-token").staff.board.query({ slug: "harbour-street" })).rejects.toMatchObject({ data: { code: "UNAUTHORIZED" } });

    const v2 = await staff.staff.start.mutate({ slug: "harbour-street", ticketId: t.id, version: v });
    await staff.staff.finish.mutate({ slug: "harbour-street", ticketId: t.id, version: v2 });
    const done = await anon.ticket.status.query({ ticketId: joined.ticket.id, secret: joined.secret });
    expect(done.status).toBe("done");

    if (DB) {
      const p = new pg.Pool({ connectionString: DB });
      const row = (await p.query("select phone from tickets where id = $1", [t.id])).rows[0];
      expect(row.phone).toBeNull();
      await p.end();
    }
  });

  it("rejects bad input with field errors", async () => {
    await expect(
      client().queue.join.mutate({ slug: "harbour-street", name: "", serviceId: "cut", partySize: 1, smsConsent: false, idempotencyKey: "abcdefgh" }),
    ).rejects.toThrow("Enter a name");
  });
});
