import { initTRPC, TRPCError } from "@trpc/server";
import { z } from "zod";
import { type StaffClaims, sameDigest, sha256, signStaff } from "./crypto.js";
import { type Board, type PublicTicket, Queue, QueueError } from "./queue.js";
import { JoinInput, StaffAction, TicketRef } from "./types.js";

export interface Context {
  queue: Queue;
  now: () => number;
  /** Identifies the device for rate limiting: the client IP on the server, a fixed key in the demo. */
  deviceKey: string;
  /** Verified staff session from the Authorization header, if any. */
  staff: StaffClaims | null;
  staffSecret: string;
  /** SHA-256 of each location's staff PIN, by slug. */
  staffPinHashes: Record<string, string>;
}

// The public demo runs this same router in the browser (packages/demo), so it must be allowed
// outside a server. The API itself still serves it from NestJS.
const t = initTRPC.context<Context>().create({ allowOutsideOfServer: true });

const CODES = {
  NOT_FOUND: "NOT_FOUND",
  CONFLICT: "CONFLICT",
  BAD_REQUEST: "BAD_REQUEST",
  CLOSED: "PRECONDITION_FAILED",
  TOO_MANY_REQUESTS: "TOO_MANY_REQUESTS",
  UNAUTHORIZED: "UNAUTHORIZED",
} as const;

const errors = t.middleware(async ({ next }) => {
  const res = await next();
  if (!res.ok && res.error.cause instanceof QueueError) {
    const e = res.error.cause;
    throw new TRPCError({ code: CODES[e.code], message: e.message, cause: e });
  }
  return res;
});

const publicProcedure = t.procedure.use(errors);

/** Staff procedures need a session for the same location as the input's slug. */
const staffProcedure = publicProcedure.use(async ({ ctx, next, getRawInput }) => {
  const input = (await getRawInput()) as { slug?: string } | undefined;
  if (!ctx.staff) throw new TRPCError({ code: "UNAUTHORIZED", message: "Sign in as staff" });
  if (input?.slug && input.slug !== ctx.staff.slug) throw new TRPCError({ code: "FORBIDDEN", message: "Not your location" });
  return next({ ctx: { ...ctx, staff: ctx.staff } });
});

const slugOnly = z.object({ slug: z.string().min(1) });

/** A session can run out while its board is open on the wall; the next change must not show. */
function stillSignedIn(ctx: { staff: StaffClaims; now: () => number }) {
  if (ctx.staff.exp <= ctx.now()) throw new TRPCError({ code: "UNAUTHORIZED", message: "Sign in as staff" });
}

/**
 * Yields a value now and again whenever the location's line changes, plus a heartbeat so wait
 * times keep counting down, until the client goes away.
 */
async function* live<T>(queue: Queue, locationId: string, read: () => Promise<T>, signal?: AbortSignal): AsyncGenerator<T> {
  let wake: (() => void) | null = null;
  let dirty = true;
  const off = queue.events.on(locationId, () => {
    dirty = true;
    wake?.();
  });
  const beat = setInterval(() => {
    dirty = true;
    wake?.();
  }, 30_000);
  const abort = () => wake?.();
  signal?.addEventListener("abort", abort);
  let last = "";
  try {
    while (!signal?.aborted) {
      if (dirty) {
        dirty = false;
        const value = await read();
        const json = JSON.stringify(value);
        if (json !== last) {
          last = json;
          yield value;
        }
        continue;
      }
      await new Promise<void>((r) => (wake = r));
      wake = null;
    }
  } finally {
    off();
    clearInterval(beat);
    signal?.removeEventListener("abort", abort);
  }
}

export const appRouter = t.router({
  location: t.router({
    get: publicProcedure.input(slugOnly).query(({ ctx, input }) => ctx.queue.publicLocation(input.slug, ctx.now())),
  }),

  queue: t.router({
    join: publicProcedure
      .input(JoinInput)
      .mutation(({ ctx, input }) => ctx.queue.join(input, ctx.deviceKey, ctx.now())),
  }),

  ticket: t.router({
    status: publicProcedure.input(TicketRef).query(({ ctx, input }) => ctx.queue.status(input.ticketId, input.secret, ctx.now())),
    runLate: publicProcedure.input(TicketRef).mutation(({ ctx, input }) => ctx.queue.runLate(input.ticketId, input.secret, ctx.now())),
    leave: publicProcedure.input(TicketRef).mutation(({ ctx, input }) => ctx.queue.leave(input.ticketId, input.secret, ctx.now())),
    watch: publicProcedure.input(TicketRef).subscription(async function* ({ ctx, input, signal }): AsyncGenerator<PublicTicket> {
      await ctx.queue.status(input.ticketId, input.secret, ctx.now()); // checks the secret before subscribing
      const locId = await ctx.queue.locationIdOf(input.ticketId);
      yield* live(ctx.queue, locId, () => ctx.queue.status(input.ticketId, input.secret, ctx.now()), signal);
    }),
  }),

  staff: t.router({
    login: publicProcedure
      .input(z.object({ slug: z.string().min(1).max(60), name: z.string().trim().min(1).max(30), pin: z.string().min(4).max(12) }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.queue.pinPaused(input.slug, ctx.deviceKey, ctx.now())) {
          throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many wrong PINs; wait a few minutes and try again" });
        }
        const expected = Object.hasOwn(ctx.staffPinHashes, input.slug) ? ctx.staffPinHashes[input.slug]! : "";
        if (!sameDigest(expected, await sha256(`${input.slug}:${input.pin}`))) {
          ctx.queue.wrongPin(input.slug, ctx.deviceKey, ctx.now());
          throw new TRPCError({ code: "UNAUTHORIZED", message: "Wrong location or PIN" });
        }
        const exp = ctx.now() + 12 * 3600_000;
        return { token: await signStaff({ slug: input.slug, name: input.name, exp }, ctx.staffSecret), exp };
      }),
    board: staffProcedure.input(slugOnly).query(({ ctx, input }) => ctx.queue.board(input.slug, ctx.now())),
    watch: staffProcedure.input(slugOnly).subscription(async function* ({ ctx, input, signal }): AsyncGenerator<Board> {
      const loc = await ctx.queue.location(input.slug);
      yield* live(ctx.queue, loc.id, () => {
        stillSignedIn(ctx);
        return ctx.queue.board(input.slug, ctx.now());
      }, signal);
    }),
    notify: staffProcedure.input(StaffAction.extend(slugOnly.shape)).mutation(({ ctx, input }) =>
      ctx.queue.notify(input.slug, input.ticketId, input.version, ctx.now())),
    start: staffProcedure.input(StaffAction.extend(slugOnly.shape)).mutation(({ ctx, input }) =>
      ctx.queue.start(input.slug, input.ticketId, input.version, ctx.now())),
    finish: staffProcedure.input(StaffAction.extend(slugOnly.shape)).mutation(({ ctx, input }) =>
      ctx.queue.finish(input.slug, input.ticketId, input.version, ctx.now())),
    noShow: staffProcedure.input(StaffAction.extend(slugOnly.shape)).mutation(({ ctx, input }) =>
      ctx.queue.noShow(input.slug, input.ticketId, input.version, ctx.now())),
    setStaff: staffProcedure.input(slugOnly.extend({ staffOnDuty: z.number().int().min(1).max(20) })).mutation(({ ctx, input }) =>
      ctx.queue.setStaff(input.slug, input.staffOnDuty)),
    setOpen: staffProcedure.input(slugOnly.extend({ open: z.boolean() })).mutation(({ ctx, input }) =>
      ctx.queue.setOpen(input.slug, input.open)),
  }),
});

export type AppRouter = typeof appRouter;
export const createCaller = t.createCallerFactory(appRouter);
