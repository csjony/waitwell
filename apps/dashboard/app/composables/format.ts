export const clock = (ms: number | null | undefined) =>
  ms ? new Date(ms).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : "";

export const mins = (n: number | null | undefined) => (n == null ? "" : n < 60 ? `${n} min` : `${Math.floor(n / 60)} h ${n % 60} min`);

export function errorText(e: unknown): string {
  const m = e instanceof Error ? e.message : String(e);
  try {
    const issues = JSON.parse(m);
    if (Array.isArray(issues)) return issues.map((i: { message: string }) => i.message).join(". ");
  } catch { /* plain message */ }
  return m;
}
