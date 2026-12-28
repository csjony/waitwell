import { describe, expect, it } from "vitest";
import { formatWait, ordinal } from "../src/format";

describe("format", () => {
  it("says waits the way people do", () => {
    expect(formatWait(0)).toBe("any minute now");
    expect(formatWait(25)).toBe("about 25 min");
    expect(formatWait(60)).toBe("about 1 h");
    expect(formatWait(95)).toBe("about 1 h 35 min");
  });
  it("ordinals", () => {
    expect([1, 2, 3, 4, 11, 12, 13, 21, 22].map(ordinal)).toEqual(["1st", "2nd", "3rd", "4th", "11th", "12th", "13th", "21st", "22nd"]);
  });
});
