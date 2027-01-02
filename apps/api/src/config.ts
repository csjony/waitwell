/** Settings from the environment, checked once at start-up. */
export interface Config {
  databaseUrl: string | null; // null: in-memory store (local tryout only)
  staffSecret: string;
  /** slug -> PIN, from WAITWELL_STAFF_PINS="harbour-street:2468,other:1357". Hashed before use. */
  staffPins: Record<string, string>;
  corsOrigins: string[] | true;
  port: number;
  seedDemo: boolean;
  trustProxy: boolean;
}

export const CONFIG = Symbol("CONFIG");

const flag = (v: string | undefined) => v === "1" || v === "true";

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const production = env.NODE_ENV === "production";
  const staffSecret = env.WAITWELL_STAFF_SECRET ?? (production ? "" : "dev-only-secret-change-me");
  if (production && staffSecret.length < 32) {
    throw new Error("Set WAITWELL_STAFF_SECRET to at least 32 random characters");
  }
  const staffPins = Object.fromEntries(
    (env.WAITWELL_STAFF_PINS ?? (production ? "" : "harbour-street:2468"))
      .split(",")
      .map((p) => p.trim().split(":"))
      .filter((p): p is [string, string] => p.length === 2 && !!p[0] && !!p[1]),
  );
  if (production && !Object.keys(staffPins).length) {
    throw new Error("Set WAITWELL_STAFF_PINS, for example harbour-street:482913");
  }
  const weak = Object.keys(staffPins).filter((slug) => staffPins[slug]!.length < 6);
  if (production && weak.length && !flag(env.WAITWELL_SEED_DEMO)) {
    throw new Error(`Use a PIN of at least 6 characters for: ${weak.join(", ")}`);
  }
  if (production && !env.DATABASE_URL) throw new Error("Set DATABASE_URL: without it the line is lost on every restart");
  return {
    databaseUrl: env.DATABASE_URL ?? null,
    staffSecret,
    staffPins,
    corsOrigins: env.WAITWELL_CORS_ORIGINS ? env.WAITWELL_CORS_ORIGINS.split(",").map((s) => s.trim()) : true,
    port: Number(env.PORT ?? 3000),
    seedDemo: env.WAITWELL_SEED_DEMO === undefined ? !production : flag(env.WAITWELL_SEED_DEMO),
    trustProxy: flag(env.WAITWELL_TRUST_PROXY),
  };
}
