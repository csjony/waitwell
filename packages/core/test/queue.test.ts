import { describe, expect, it } from "vitest";
import { DEMO_LOCATION, DEMO_PIN, createCaller, verifyStaff } from "../src/index.js";
import { MIN, setup } from "./helpers.js";

describe("joining and waiting", () => {
  it("gives a code, a secret link and a position with a wait estimate", async () => {
    const { join, anon, clock, slug, staff } = await setup();
    const a = await join("Ana");
    const b = await join("Bo");
    const c = await join("Cy");
    expect([a.ticket.code, b.ticket.code, c.ticket.code]).toEqual(["A1", "A2", "A3"]);
    expect(c.ticket.position).toBe(3);
    expect(c.ticket.waitMin).toBe(30); // two barbers, thirty-minute cuts
    // Nobody in the chair yet: the wait doesn't count down by itself.
    clock.now += 5 * MIN;
    expect((await anon.ticket.status({ ticketId: c.ticket.id, secret: c.secret })).waitMin).toBe(30);
    // Both barbers start; five minutes later Cy is 25 minutes away.
    for (const t of (await staff.staff.board({ slug })).tickets.slice(0, 2)) {
      await staff.staff.start({ slug, ticketId: t.id, version: t.version });
    }
    clock.now += 5 * MIN;
    const st = await anon.ticket.status({ ticketId: c.ticket.id, secret: c.secret });
    expect([st.position, st.waitMin]).toEqual([1, 25]);
    const loc = await anon.location.get({ slug });
    expect(loc.waiting).toBe(1);
    expect(loc.services.find((s) => s.id === "beard")!.waitMin).toBe(25);
  });

  it("refuses a wrong secret with the same error as a missing ticket", async () => {
    const { join, anon } = await setup();
    const a = await join("Ana");
    await expect(anon.ticket.status({ ticketId: a.ticket.id, secret: "x".repeat(32) })).rejects.toThrow("Ticket not found");
    await expect(anon.ticket.status({ ticketId: "nope", secret: a.secret })).rejects.toThrow("Ticket not found");
  });

  it("is idempotent per request and rate limited per device", async () => {
    const { ctx, slug } = await setup();
    const c = createCaller(ctx({ deviceKey: "same" }));
    const input = { slug, name: "Ana", serviceId: "cut", partySize: 1, smsConsent: false, idempotencyKey: "a-key-the-phone-made" };
    const first = await c.queue.join(input);
    // The answer got lost and the phone asks again: the same ticket, with a link that works.
    const second = await c.queue.join(input);
    expect([second.ticket.id, second.secret]).toEqual([first.ticket.id, first.secret]);
    expect((await c.ticket.status({ ticketId: second.ticket.id, secret: second.secret })).position).toBe(1);
    for (let i = 0; i < 19; i++) await c.queue.join({ ...input, idempotencyKey: `another-customer-${i}` });
    await expect(c.queue.join({ ...input, idempotencyKey: "one-too-many-here" })).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
    await expect(c.queue.join({ ...input, idempotencyKey: "guessable" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("lets customers push back twice and leave", async () => {
    const { join, anon } = await setup();
    const a = await join("Ana");
    await join("Bo");
    await join("Cy");
    const ref = { ticketId: a.ticket.id, secret: a.secret };
    expect((await anon.ticket.runLate(ref)).position).toBe(3);
    await anon.ticket.runLate(ref);
    await expect(anon.ticket.runLate(ref)).rejects.toThrow("twice");
    expect((await anon.ticket.leave(ref)).status).toBe("left");
  });

  it("won't take walk-ins while closed", async () => {
    const { staff, join, slug } = await setup();
    await staff.staff.setOpen({ slug, open: false });
    await expect(join("Ana")).rejects.toMatchObject({ code: "PRECONDITION_FAILED" });
  });
});

describe("staff", () => {
  it("needs a session, for their own location", async () => {
    const { anon, staff, slug } = await setup();
    await expect(anon.staff.board({ slug })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(staff.staff.board({ slug: "elsewhere" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(anon.staff.login({ slug, name: "x", pin: "0000" })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("calls, serves and learns how long a service really takes", async () => {
    const { staff, join, clock, slug, anon } = await setup();
    const a = await join("Ana", "cut", { phone: "+44 7700 900678", smsConsent: true });
    let board = await staff.staff.board({ slug });
    const t = board.tickets[0]!;
    expect(t.phoneHint).toBe("••78");
    expect(JSON.stringify(board)).not.toContain("7700");
    const v2 = await staff.staff.notify({ slug, ticketId: t.id, version: t.version });
    board = await staff.staff.board({ slug });
    expect(board.outbox[0]).toMatchObject({ ticketCode: "A1", to: "••78" });
    expect(board.outbox[0]!.body).toContain("you're next");
    expect((await anon.ticket.status({ ticketId: a.ticket.id, secret: a.secret })).arriveByMs).toBe(clock.now + 10 * MIN);
    const v3 = await staff.staff.start({ slug, ticketId: t.id, version: v2 });
    clock.now += 40 * MIN;
    await staff.staff.finish({ slug, ticketId: t.id, version: v3 });
    board = await staff.staff.board({ slug });
    expect(board.today).toMatchObject({ served: 1, avgWaitMin: 0, avgServiceMin: { cut: 40 } });
    expect(board.tickets).toHaveLength(0);
  });

  it("stops two people acting on the same ticket at once", async () => {
    const { staff, join, slug } = await setup();
    await join("Ana");
    const t = (await staff.staff.board({ slug })).tickets[0]!;
    await staff.staff.notify({ slug, ticketId: t.id, version: t.version });
    await expect(staff.staff.notify({ slug, ticketId: t.id, version: t.version })).rejects.toMatchObject({ code: "CONFLICT" });
  });

  it("won't start more customers than staff on duty", async () => {
    const { staff, join, slug } = await setup();
    for (const n of ["Ana", "Bo", "Cy"]) await join(n);
    const ts = (await staff.staff.board({ slug })).tickets;
    await staff.staff.start({ slug, ticketId: ts[0]!.id, version: ts[0]!.version });
    await staff.staff.start({ slug, ticketId: ts[1]!.id, version: ts[1]!.version });
    await expect(staff.staff.start({ slug, ticketId: ts[2]!.id, version: ts[2]!.version })).rejects.toThrow("busy");
    await staff.staff.setStaff({ slug, staffOnDuty: 3 });
    await staff.staff.start({ slug, ticketId: ts[2]!.id, version: ts[2]!.version });
  });

  it("marks no-shows only after calling, flags overdue and wipes the phone number", async () => {
    const { staff, join, clock, slug, repo } = await setup();
    await join("Ana", "cut", { phone: "+44 7700 900123", smsConsent: true });
    let t = (await staff.staff.board({ slug })).tickets[0]!;
    await expect(staff.staff.noShow({ slug, ticketId: t.id, version: t.version })).rejects.toThrow("waiting");
    const called = await staff.staff.notify({ slug, ticketId: t.id, version: t.version });
    clock.now += 4 * MIN;
    await expect(staff.staff.noShow({ slug, ticketId: t.id, version: called })).rejects.toThrow("still has 6");
    clock.now += 7 * MIN;
    t = (await staff.staff.board({ slug })).tickets[0]!;
    expect(t.overdue).toBe(true);
    await staff.staff.noShow({ slug, ticketId: t.id, version: t.version });
    expect((await repo.getTicket(t.id))!.phone).toBeNull();
  });

  it("keeps to the staff on duty when two start someone at the same moment", async () => {
    const { staff, join, slug } = await setup();
    for (const n of ["Ana", "Bo", "Cy", "Di"]) await join(n);
    const ts = (await staff.staff.board({ slug })).tickets;
    const started = await Promise.allSettled(ts.map((t) => staff.staff.start({ slug, ticketId: t.id, version: t.version })));
    expect(started.filter((r) => r.status === "fulfilled")).toHaveLength(2);
  });

  it("shows only this shop's texts", async () => {
    const { staff, join, slug, repo, queue, clock } = await setup();
    await repo.saveLocation({ ...DEMO_LOCATION, id: "loc_other", slug: "other-shop", name: "Other shop" });
    const input = { slug: "other-shop", name: "Secret Customer", serviceId: "cut", partySize: 1, smsConsent: true, phone: "+44 7700 900111", idempotencyKey: "other-shop-customer" };
    const { ticket } = await queue.join(input, "x", clock.now);
    await queue.notify("other-shop", ticket.id, 1, clock.now);
    await join("Ana");
    expect(JSON.stringify(await staff.staff.board({ slug }))).not.toContain("Secret Customer");
    expect((await queue.board("other-shop", clock.now)).outbox).toHaveLength(1);
  });

  it("pauses after wrong PINs from one address, and from many at one shop", async () => {
    const { ctx, clock, slug } = await setup();
    const from = (deviceKey: string) => createCaller(ctx({ deviceKey })).staff;
    const wrong = (d: string) => from(d).login({ slug, name: "x", pin: "0000" });
    for (let i = 0; i < 5; i++) await expect(wrong("a")).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(from("a").login({ slug, name: "Rui", pin: DEMO_PIN })).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
    await from("b").login({ slug, name: "Rui", pin: DEMO_PIN });
    clock.now += 11 * MIN;
    await from("a").login({ slug, name: "Rui", pin: DEMO_PIN });
    for (let i = 0; i < 25; i++) await wrong(`net-${i}`).catch(() => {});
    await expect(wrong("fresh")).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });
  });

  it("closes a visit nobody closed, and forgets its phone number", async () => {
    const { staff, join, clock, slug, repo, queue } = await setup();
    const a = await join("Ana", "cut", { phone: "+44 7700 900123", smsConsent: true });
    clock.now += 11 * 60 * MIN;
    expect(await queue.closeForgotten(clock.now)).toBe(0);
    clock.now += 2 * 60 * MIN;
    expect(await queue.closeForgotten(clock.now)).toBe(1);
    expect(await repo.getTicket(a.ticket.id)).toMatchObject({ status: "left", phone: null });
    expect((await staff.staff.board({ slug })).tickets).toHaveLength(0);
  });
});

describe("live updates", () => {
  it("stops when the staff session runs out", async () => {
    const { staff, join, clock, slug } = await setup();
    const it = (await staff.staff.watch({ slug }))[Symbol.asyncIterator]();
    await it.next();
    clock.now += 13 * 60 * MIN;
    await join("Ana");
    await expect(it.next()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("pushes a new board when the line changes", async () => {
    const { staff, join, slug } = await setup();
    const ac = new AbortController();
    const it = (await staff.staff.watch({ slug }, { signal: ac.signal }))[Symbol.asyncIterator]();
    expect((await it.next()).value.tickets).toHaveLength(0);
    await join("Ana");
    expect((await it.next()).value.tickets.map((t: { name: string }) => t.name)).toEqual(["Ana"]);
    ac.abort();
    await it.return?.();
  });
});

it("a mangled staff token is no session, not an error", async () => {
  for (const t of ["", "x", "a.b", "%%%.###", `${"a".repeat(20)}.${"b".repeat(43)}`]) expect(await verifyStaff(t, "secret", 0)).toBeNull();
});
