/** SHA-256 password hashing via Web Crypto.

 ⚠️ DEMO ONLY — NOT PRODUCTION SECURITY ⚠️

Real apps use bcrypt/argon2 with a per-user salt, computed on the
server. This is unsalted SHA-256 computed in the browser, fast and
rainbow-table-vulnerable. BUT it still teaches the right pattern:
never store plaintext passwords, even in a demo.
 */

export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder();
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(password));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
