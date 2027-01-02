import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config.js";

const prod = {
  NODE_ENV: "production", DATABASE_URL: "postgresql://x", WAITWELL_STAFF_SECRET: "s".repeat(32), WAITWELL_STAFF_PINS: "shop:482913",
};

describe("settings", () => {
  it("reads 1 and true alike, and leaves the made-up shop out of production", () => {
    expect(loadConfig(prod)).toMatchObject({ seedDemo: false, trustProxy: false });
    expect(loadConfig({ ...prod, WAITWELL_TRUST_PROXY: "1", WAITWELL_SEED_DEMO: "true" })).toMatchObject({ seedDemo: true, trustProxy: true });
    expect(loadConfig({}).seedDemo).toBe(true);
  });

  it("won't start production half set up", () => {
    for (const missing of ["DATABASE_URL", "WAITWELL_STAFF_SECRET", "WAITWELL_STAFF_PINS"]) {
      expect(() => loadConfig({ ...prod, [missing]: undefined })).toThrow(missing);
    }
    expect(() => loadConfig({ ...prod, WAITWELL_STAFF_PINS: "shop:1234" })).toThrow("at least 6");
  });
});
