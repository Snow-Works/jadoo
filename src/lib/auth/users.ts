/** Client-side user registry backed by localStorage.

Trust model:
- Demo accounts (test@jadoo.com, admin@jadoo.com) live on the
SERVER inside /api/auth/login — those are checked first.
- Signup accounts live HERE in localStorage, per browser.
- On login, the client tries the server first, then falls back to this list.

Tradeoffs (honest):
- Accounts don't sync across devices
- Clearing browser storage wipes signup users
- Passwords are SHA-256 hashed (see hash.ts — not prod-safe)
 */

export interface StoredUser {
  email: string;
  name: string;
  passwordHash: string;
  createdAt: string;
}

const STORAGE_KEY = 'jadoo_users_v1';

function safeStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function getUsers(): StoredUser[] {
  const storage = safeStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]): void {
  const storage = safeStorage();
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Quota exceeded or private mode — silently no-op
  }
}

export function findUserByEmail(email: string): StoredUser | null {
  const target = email.trim().toLowerCase();
  return getUsers().find((u) => u.email === target) ?? null;
}

export function emailExists(email: string): boolean {
  return findUserByEmail(email) !== null;
}

export function saveUser(user: StoredUser): void {
  const users = getUsers();
  users.push({ ...user, email: user.email.trim().toLowerCase() });
  writeUsers(users);
}
