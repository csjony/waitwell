import type { Location, ServiceStat, Ticket } from "./types.js";

const MIN = 60_000;

/** New average after one more observed service time. Recent visits count most. */
export function ewma(prev: ServiceStat | undefined, seedMinutes: number, observedMinutes: number, alpha = 0.3) {
  // Ignore obvious mistakes (a ticket left "serving" over lunch) so one slip can't skew waits.
  const clamped = Math.min(Math.max(observedMinutes, seedMinutes * 0.25), seedMinutes * 4);
  if (!prev || prev.samples === 0) return { avgMinutes: clamped, samples: 1 };
  return { avgMinutes: prev.avgMinutes + alpha * (clamped - prev.avgMinutes), samples: prev.samples + 1 };
}

export interface Estimate {
  ticketId: string;
  position: number; // 1-based among people still waiting
  etaMs: number; // when service is expected to start
  waitMin: number; // minutes from now
}

/**
 * Simulates the line: each staff member frees up when their current customer's expected
 * service time runs out; waiting tickets, in queue order, go to whoever frees up first.
 * Service time per ticket is the learned average for that service (seeded from the menu),
 * scaled a little for larger parties.
 */
export function estimate(location: Location, tickets: Ticket[], stats: ServiceStat[], now: number): Estimate[] {
  const staff = Math.max(location.staffOnDuty, 1);
  const minutesFor = (t: Ticket) => {
    const svc = location.services.find((s) => s.id === t.serviceId);
    const learned = stats.find((s) => s.serviceId === t.serviceId && s.samples > 0)?.avgMinutes;
    const base = learned ?? svc?.minutes ?? 15;
    return base * (1 + 0.25 * (t.partySize - 1));
  };

  const free: number[] = [];
  const serving = tickets.filter((t) => t.status === "serving").sort((a, b) => (a.startedAt ?? 0) - (b.startedAt ?? 0));
  for (const t of serving.slice(0, staff)) {
    const end = (t.startedAt ?? now) + minutesFor(t) * MIN;
    // If someone is running over, assume they finish a couple of minutes from now.
    free.push(Math.max(end, now + 2 * MIN));
  }
  while (free.length < staff) free.push(now);

  const line = queueOrder(tickets);
  return line.map((t, i) => {
    free.sort((a, b) => a - b);
    const start = free[0]!;
    free[0] = start + minutesFor(t) * MIN;
    return { ticketId: t.id, position: i + 1, etaMs: start, waitMin: Math.max(0, Math.round((start - now) / MIN)) };
  });
}

/** Notified customers keep their place at the front; everyone else by queue key. */
export function queueOrder(tickets: Ticket[]): Ticket[] {
  const rank = (t: Ticket) => (t.status === "notified" ? 0 : 1);
  return tickets
    .filter((t) => t.status === "waiting" || t.status === "notified")
    .sort((a, b) => rank(a) - rank(b) || a.queueKey - b.queueKey || a.joinedAt - b.joinedAt);
}

/** What a newcomer would wait if they joined now for this service. */
export function quote(location: Location, tickets: Ticket[], stats: ServiceStat[], serviceId: string, now: number): number {
  const probe: Ticket = {
    id: "__probe__", locationId: location.id, code: "", name: "", partySize: 1, serviceId, phone: null,
    smsConsent: false, status: "waiting", joinedAt: now, notifiedAt: null, startedAt: null, finishedAt: null,
    queueKey: Number.MAX_SAFE_INTEGER, lateCount: 0, secretHash: "", idempotencyKey: "", version: 0,
  };
  const all = estimate(location, [...tickets, probe], stats, now);
  return all.find((e) => e.ticketId === probe.id)!.waitMin;
}
