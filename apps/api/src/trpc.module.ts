import { Inject, Injectable, type MiddlewareConsumer, Module, type NestMiddleware } from "@nestjs/common";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { type Context, Queue, appRouter, verifyStaff } from "@waitwell/core";
import type { NextFunction, Request, Response } from "express";
import { CONFIG, type Config } from "./config.js";
import { PIN_HASHES, QUEUE, QueueModule } from "./queue.module.js";

/** Mounts the tRPC router at /trpc, building each request's context from Nest's providers. */
@Injectable()
export class TrpcMiddleware implements NestMiddleware {
  private handler: ReturnType<typeof createExpressMiddleware>;

  constructor(
    @Inject(QUEUE) queue: Queue,
    @Inject(CONFIG) config: Config,
    @Inject(PIN_HASHES) pins: Record<string, string>,
  ) {
    this.handler = createExpressMiddleware({
      router: appRouter,
      createContext: async ({ req, info }): Promise<Context> => {
        // Staff send their session as a bearer token; subscriptions over SSE can't set headers,
        // so they pass it as a connection parameter instead.
        const header = req.headers.authorization?.replace(/^Bearer /i, "");
        const fromParams = info.connectionParams?.token;
        const token = header ?? (typeof fromParams === "string" ? fromParams : undefined);
        const staff = token ? await verifyStaff(token, config.staffSecret, Date.now()) : null;
        return { queue, now: Date.now, deviceKey: req.ip ?? "unknown", staff, staffSecret: config.staffSecret, staffPinHashes: pins };
      },
      onError: ({ error, path }) => {
        if (error.code === "INTERNAL_SERVER_ERROR") console.error(`tRPC ${path}:`, error.cause ?? error);
      },
    });
  }

  use(req: Request, res: Response, next: NextFunction) {
    this.handler(req, res, next);
  }
}

@Module({ imports: [QueueModule], providers: [TrpcMiddleware] })
export class TrpcModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TrpcMiddleware).forRoutes("trpc");
  }
}
