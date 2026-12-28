import { describe, expect, it } from "vitest";
import { DEMO_LOCATION, estimate, ewma, quote, type Ticket } from "../src/index.js";

const MIN = 60_000;
const now = 1_000_000_000_000;
const t = (id: string, over: Partial<Ticket> = {}): Ticket => ({
  id, locationId: "loc", code: id, name: id, partySize: 1, serviceId: "cut", phone: null, smsConsent: false,
  status: "waiting", joinedAt: now, notifiedAt: null, startedAt: null, finishedAt: null, queueKey: now, lateCount: 0,
  secretHash: "", idempotencyKey: id, version: 1, ...over,
});

describe("estimate", () => {
  it("shares the line across staff on duty", () => {
    const tickets = [t("a", { queueKey: 1 }), t("b", { queueKey: 2 }), t("c", { queueKey: 3 })];
    const e = estimate({ ...DEMO_LOCATION, staffOnDuty: 2 }, tickets, [], now);
    expect(e.map((x) => [x.ticketId, x.position, x.waitMin])).toEqual([["a", 1, 0], ["b", 2, 0], ["c", 3, 30]]);
  });

  it("counts down the people being served and uses learned service times", () => {
    const tickets = [t("s1", { status: "serving", startedAt: now - 20 * MIN }), t("s2", { status: "serving", startedAt: now - 5 * MIN }), t("a")];
    const learned = [{ locationId: "loc", serviceId: "cut", avgMinutes: 40, samples: 5 }];
    expect(estimate(DEMO_LOCATION, tickets, [], now)[0]!.waitMin).toBe(10); // 30-minute menu time
    expect(estimate(DEMO_LOCATION, tickets, learned, now)[0]!.waitMin).toBe(20); // 40 learned
  });

  it("keeps notified customers at the front and honours late push-backs", () => {
    const tickets = [t("a", { queueKey: 1 }), t("b", { queueKey: 2, status: "notified" }), t("c", { queueKey: now + 10 * MIN })];
    expect(estimate({ ...DEMO_LOCATION, staffOnDuty: 1 }, tickets, [], now).map((x) => x.ticketId)).toEqual(["b", "a", "c"]);
  });

  it("assumes a customer running over finishes soon, not in the past", () => {
    const tickets = [t("s", { status: "serving", startedAt: now - 90 * MIN }), t("a")];
    expect(estimate({ ...DEMO_LOCATION, staffOnDuty: 1 }, tickets, [], now)[0]!.waitMin).toBe(2);
  });

  it("quotes a newcomer's wait per service", () => {
    const tickets = [t("a"), t("b"), t("c")];
    expect(quote({ ...DEMO_LOCATION, staffOnDuty: 1 }, tickets, [], "beard", now)).toBe(90);
  });
});

describe("ewma", () => {
  it("starts from the first sample, moves 30% towards new ones and clamps outliers", () => {
    expect(ewma(undefined, 30, 25)).toEqual({ avgMinutes: 25, samples: 1 });
    expect(ewma({ locationId: "l", serviceId: "cut", avgMinutes: 30, samples: 3 }, 30, 40).avgMinutes).toBeCloseTo(33);
    expect(ewma(undefined, 30, 600).avgMinutes).toBe(120);
  });
});
