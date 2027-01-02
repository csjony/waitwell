import { describe, expect, it } from "vitest";
import { dayStart, localDay } from "../src/index.js";

const at = (iso: string) => Date.parse(iso);

describe("the shop's own day", () => {
  it("changes at midnight where the shop is", () => {
    expect(localDay(at("2026-12-14T23:30:00Z"), "Europe/Lisbon")).toBe("2026-12-14");
    expect(localDay(at("2026-12-14T23:30:00Z"), "Asia/Dhaka")).toBe("2026-12-15");
    expect(localDay(at("2026-12-15T03:00:00Z"), "America/New_York")).toBe("2026-12-14");
    expect(dayStart(at("2026-12-14T23:30:00.250Z"), "Asia/Dhaka")).toBe(at("2026-12-14T18:00:00Z"));
    expect(dayStart(at("2026-12-15T03:00:00Z"), "America/New_York")).toBe(at("2026-12-14T05:00:00Z"));
  });

  it("holds on the days the clocks change", () => {
    expect(dayStart(at("2026-03-29T12:00:00Z"), "Europe/Lisbon")).toBe(at("2026-03-29T00:00:00Z"));
    expect(dayStart(at("2026-10-25T12:00:00Z"), "Europe/Lisbon")).toBe(at("2026-10-24T23:00:00Z"));
    expect(dayStart(at("2026-03-08T20:00:00Z"), "America/New_York")).toBe(at("2026-03-08T05:00:00Z"));
    expect(dayStart(at("2026-11-01T20:00:00Z"), "America/New_York")).toBe(at("2026-11-01T04:00:00Z"));
  });
});
