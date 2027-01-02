import { DEMO_LOCATION, DEMO_PIN, MemoryRepo, Queue, createCaller, pinHash, verifyStaff, type Context } from "../src/index.js";

export const SECRET = "test-staff-secret";
export const MIN = 60_000;

export async function setup(start = Date.UTC(2026, 11, 14, 10, 0)) {
  const repo = new MemoryRepo();
  await repo.saveLocation(structuredClone(DEMO_LOCATION));
  const queue = new Queue(repo);
  const clock = { now: start };
  const pins = { [DEMO_LOCATION.slug]: await pinHash(DEMO_LOCATION.slug, DEMO_PIN) };
  const ctx = (over: Partial<Context> = {}): Context => ({
    queue, now: () => clock.now, deviceKey: "dev-1", staff: null, staffSecret: SECRET, staffPinHashes: pins, ...over,
  });
  const anon = createCaller(ctx());
  const { token } = await anon.staff.login({ slug: DEMO_LOCATION.slug, name: "Rui", pin: DEMO_PIN });
  const staff = createCaller(ctx({ staff: await verifyStaff(token, SECRET, clock.now) }));
  let n = 0;
  const join = (name: string, serviceId = "cut", extra: Record<string, unknown> = {}, device = `d${n}`) =>
    createCaller(ctx({ deviceKey: device })).queue.join({
      slug: DEMO_LOCATION.slug, name, serviceId, partySize: 1, smsConsent: false, idempotencyKey: `key-${name}-${n++}-abcdefghij`, ...extra,
    });
  return { repo, queue, clock, ctx, anon, staff, join, slug: DEMO_LOCATION.slug };
}
