// Web Crypto, so the same code runs in Node (the API) and the browser (the demo).

const enc = new TextEncoder();

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function randomId(): string {
  return crypto.randomUUID();
}

export async function sha256(text: string): Promise<string> {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text)));
  return [...d].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hmacKey(secret: string) {
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

/**
 * The secret in a customer's link. It follows from the key their device made, so a device that
 * never heard the answer to its join can ask again and get the same link, while the server
 * stores only hashes of both.
 */
export async function ticketSecret(joinKey: string, ticketId: string): Promise<string> {
  const mac = await crypto.subtle.sign("HMAC", await hmacKey(joinKey), enc.encode(`ticket:${ticketId}`));
  return b64url(new Uint8Array(mac));
}

export interface StaffClaims {
  slug: string;
  name: string;
  exp: number; // ms since epoch
}

/** A signed staff session: base64url(JSON).base64url(HMAC-SHA256). */
export async function signStaff(claims: StaffClaims, secret: string): Promise<string> {
  const body = b64url(enc.encode(JSON.stringify(claims)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

export async function verifyStaff(token: string, secret: string, now: number): Promise<StaffClaims | null> {
  const [body, sig] = token.split(".");
  if (!body || !sig || !/^[\w-]+\.[\w-]+$/.test(token) || sig.length !== 43) return null;
  const raw = Uint8Array.from(atob(sig.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  // crypto.subtle.verify compares in constant time.
  const ok = await crypto.subtle.verify("HMAC", await hmacKey(secret), raw, enc.encode(body));
  if (!ok) return null;
  const claims = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(body.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)))) as StaffClaims;
  return claims.exp > now ? claims : null;
}

/** Constant-time comparison of two hex digests of equal length. */
export function sameDigest(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
