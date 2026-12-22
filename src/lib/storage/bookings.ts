/** localStorage persistence for bookings.

Reads/writes the array of Booking objects to browser localStorage
so /dashboard can display them. Guarded against SSR (`typeof window`),
JSON corruption, and quota errors.

This is a demo pattern. In production, bookings would live in a
real database and the dashboard would fetch from an API endpoint.
 */

import type { Booking } from '@/types/booking';

const STORAGE_KEY = 'jadoo_bookings_v1';

/** Safely get localStorage. Returns null during SSR or private mode. */
function safeStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Read all bookings. Returns [] if none exist or JSON is corrupt. */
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

/** Prepend a new booking (newest first). Silently fails on quota errors. */
export function saveBooking(booking: Booking): void {
  const storage = safeStorage();
  if (!storage) return;
  try {
    const existing = getBookings();
    existing.unshift(booking);
    storage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Quota exceeded or private mode — no-op
  }
}

/** Wipe all bookings. Used by dashboard "Clear all" button. */
export function clearBookings(): void {
  const storage = safeStorage();
  if (storage) storage.removeItem(STORAGE_KEY);
}
