import { Inject, Injectable, Logger, Module, type OnApplicationShutdown, type OnModuleInit } from "@nestjs/common";
import { DEMO_LOCATION, MemoryRepo, Queue, type Repo, pinHash } from "@waitwell/core";
import pg from "pg";
import { fileURLToPath } from "node:url";
import { CONFIG, type Config, loadConfig } from "./config.js";
import { PgRepo, migrate } from "./pg-repo.js";

export const REPO = Symbol("REPO");
export const QUEUE = Symbol("QUEUE");
export const PIN_HASHES = Symbol("PIN_HASHES");
export const POOL = Symbol("POOL");

const MIGRATIONS = fileURLToPath(new URL("../migrations", import.meta.url));

/** Starts the database, runs migrations, seeds the demo location, and drains the SMS outbox and closes forgotten visits. */
@Injectable()
export class Lifecycle implements OnModuleInit, OnApplicationShutdown {
  private log = new Logger("waitwell");
  private timers: NodeJS.Timeout[] = [];

  constructor(
    @Inject(CONFIG) private config: Config,
    @Inject(REPO) private repo: Repo,
    @Inject(POOL) private pool: pg.Pool | null,
    @Inject(QUEUE) private queue: Queue,
  ) {}

  async onModuleInit() {
    if (this.pool) {
      const applied = await migrate(this.pool, MIGRATIONS);
      if (applied.length) this.log.log(`Applied migrations: ${applied.join(", ")}`);
    } else {
      this.log.warn("No DATABASE_URL: using an in-memory store. Everything is lost on restart.");
    }
    if (this.config.seedDemo && !(await this.repo.getLocation(DEMO_LOCATION.slug))) {
      await this.repo.saveLocation(DEMO_LOCATION);
    }
    if (this.repo instanceof PgRepo) {
      const repo = this.repo;
      let draining = false;
      this.every(5000, async () => {
        if (draining) return;
        draining = true;
        await repo.drainOutbox(Date.now(), async (to) => this.log.log(`SMS (simulated) to ••${to.slice(-2)}`)).finally(() => (draining = false));
      });
    }
    const tidy = async () => {
      const n = await this.queue.closeForgotten(Date.now());
      if (n) this.log.log(`Closed ${n} visits left open`);
    };
    await tidy();
    this.every(10 * 60_000, tidy);
  }

  private every(ms: number, fn: () => Promise<void>) {
    this.timers.push(setInterval(() => void fn().catch((e) => this.log.error(e)), ms));
  }

  async onApplicationShutdown() {
    this.timers.forEach(clearInterval);
    await this.pool?.end();
  }
}

@Module({
  providers: [
    { provide: CONFIG, useFactory: () => loadConfig() },
    {
      provide: POOL,
      inject: [CONFIG],
      useFactory: (c: Config) => (c.databaseUrl ? new pg.Pool({ connectionString: c.databaseUrl, max: 10 }) : null),
    },
    { provide: REPO, inject: [POOL], useFactory: (pool: pg.Pool | null) => (pool ? new PgRepo(pool) : new MemoryRepo()) },
    { provide: QUEUE, inject: [REPO], useFactory: (repo: Repo) => new Queue(repo) },
    {
      provide: PIN_HASHES,
      inject: [CONFIG],
      useFactory: async (c: Config) =>
        Object.fromEntries(await Promise.all(Object.entries(c.staffPins).map(async ([slug, pin]) => [slug, await pinHash(slug, pin)]))),
    },
    Lifecycle,
  ],
  exports: [CONFIG, QUEUE, PIN_HASHES, POOL, REPO],
})
export class QueueModule {}
