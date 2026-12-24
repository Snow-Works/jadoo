/** localStorage persistence for bookings.

adds `clearUserBookings(email)` so the dashboard's
"Clear all" only wipes the CURRENT user's bookings — not
everyone's on a shared browser.
 */

import type { Booking } from '@/types/booking';

const STORAGE_KEY = 'jadoo_bookings_v1';

function safeStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function getBookings(): Booking[] {
  const storage = safeStorage();
  if (!storage) return [];
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const storage = safeStorage();
  if (!storage) return;
  try {
    const existing = getBookings();
    existing.unshift(booking); // newest first
    storage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Quota exceeded or private mode — no-op
  }
}

/** Wipe ALL bookings (used only for a hard reset). */
export function clearBookings(): void {
  const storage = safeStorage();
  if (storage) storage.removeItem(STORAGE_KEY);
}

/**
Wipe ONLY one user's bookings. Other users' entries stay.
This is what the dashboard's "Clear all" calls.
 */
export function clearUserBookings(email: string): void {
  const storage = safeStorage();
  if (!storage) return;
  try {
    const all = getBookings();
    const remaining = all.filter((b) => b.userEmail !== email);
    if (remaining.length === 0) {
      storage.removeItem(STORAGE_KEY);
    } else {
      storage.setItem(STORAGE_KEY, JSON.stringify(remaining));
    }
  } catch {
    // no-op
  }
}
