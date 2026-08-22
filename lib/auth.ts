// Lightweight, Edge-compatible auth helpers.
// A valid session cookie holds `<issuedAt>.<hmac>` where hmac = HMAC-SHA256(issuedAt, secret).
// No database, no dependencies, just Web Crypto (works in the Edge middleware runtime).

export const SESSION_COOKIE = "newco_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getSecret(): string {
  return process.env.SITE_SESSION_SECRET || "insecure-dev-secret-change-me";
}

const encoder = new TextEncoder();

async function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(value: string): Promise<string> {
  const key = await importKey(getSecret());
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return toHex(sig);
}

/** Create a signed session token for "now". */
export async function createSessionToken(): Promise<string> {
  const issuedAt = String(Date.now());
  const mac = await sign(issuedAt);
  return `${issuedAt}.${mac}`;
}

/** Verify a session token: correct signature and not older than MAX_AGE. */
export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [issuedAt, mac] = token.split(".");
  if (!issuedAt || !mac) return false;

  const expected = await sign(issuedAt);
  // constant-time-ish comparison
  if (expected.length !== mac.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ mac.charCodeAt(i);
  }
  if (diff !== 0) return false;

  const age = (Date.now() - Number(issuedAt)) / 1000;
  return Number.isFinite(age) && age >= 0 && age < MAX_AGE_SECONDS;
}

export const SESSION_MAX_AGE = MAX_AGE_SECONDS;
