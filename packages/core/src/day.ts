// A shop's day is the day on its own clock, not the server's: ticket numbers and the day's
// figures start again at midnight where the shop is.

function parts(ms: number, timezone: string): Record<string, string> {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  return Object.fromEntries(f.formatToParts(ms).map((p) => [p.type, p.value]));
}

/** The date at the shop, as "2026-12-14". */
export function localDay(ms: number, timezone: string): string {
  const p = parts(ms, timezone);
  return `${p.year}-${p.month}-${p.day}`;
}

/** When the shop's day began. */
export function dayStart(ms: number, timezone: string): number {
  const sinceMidnight = (at: number) => {
    const p = parts(at, timezone);
    return (Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second)) * 1000 + (((at % 1000) + 1000) % 1000);
  };
  let start = ms - sinceMidnight(ms);
  // The clocks changed since midnight: step over the hour that was added or lost.
  const off = sinceMidnight(start);
  if (off) start += off > 12 * 3600_000 ? 24 * 3600_000 - off : -off;
  return start;
}
