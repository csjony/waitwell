import { Controller, Get, HttpException, Inject } from "@nestjs/common";
import type pg from "pg";
import { POOL } from "./queue.module.js";

@Controller()
export class HealthController {
  constructor(@Inject(POOL) private pool: pg.Pool | null) {}

  @Get("health")
  health() {
    return { ok: true };
  }

  @Get("ready")
  async ready() {
    if (!this.pool) return { ok: true, store: "memory" };
    try {
      await this.pool.query("select 1");
      return { ok: true, store: "postgres" };
    } catch {
      throw new HttpException({ ok: false, store: "postgres" }, 503);
    }
  }
}
