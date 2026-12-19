/** Signed session cookie helpers.
 *
Runs in both Edge (middleware) and Node (API routes) — so we only
use Web Crypto (crypto.subtle) and btoa/atob, no Node-only APIs.

Format of the cookie: "<base64url(payload)>.<base64url(hmac)>"
Payload is JSON: { email, name, exp }. exp is Unix seconds.

The HMAC-SHA256 signature prevents tampering. Without AUTH_SECRET
an attacker can't forge a valid cookie.

In production set AUTH_SECRET in Vercel env vars. In local dev
the DEV_SECRET fallback below is used.
 */

export const SESSION_COOKIE_NAME = 'jadoo_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const DEV_SECRET = 'dev-only-change-me-please';

function getSecret(): string {
  return process.env.AUTH_SECRET || DEV_SECRET;
}

export interface SessionPayload {
  email: string;
  name: string;
  exp: number; // Unix seconds
}

/** Encode bytes → base64url (no padding). */
function encode(bytes: Uint8Array): string {
  let str = '';
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Decode base64url string → bytes. */
function decode(str: string): Uint8Array {
  const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** HMAC-SHA256 sign a string, return base64url signature. */
async function hmacSign(data: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return encode(new Uint8Array(sig));
}

/** Build a signed cookie value for a user. Adds `exp` automatically. */
export async function signSession(
  payload: Omit<SessionPayload, 'exp'>
): Promise<string> {
  const full: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  };
  const body = encode(new TextEncoder().encode(JSON.stringify(full)));
  const sig = await hmacSign(body);
  return `${body}.${sig}`;
}

/**
 * Verify a cookie value. Returns the payload if valid, otherwise null.
 * Handles: missing / malformed / bad signature / expired.
 */
export async function verifySession(
  token: string | undefined | null
): Promise<SessionPayload | null> {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;

  const expected = await hmacSign(body);
  if (sig !== expected) return null;

  try {
    const json = new TextDecoder().decode(decode(body));
    const payload = JSON.parse(json) as SessionPayload;
    if (payload.exp * 1000 < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}
