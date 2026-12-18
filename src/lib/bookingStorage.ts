import type { Booking } from '@/types/booking';

const KEY = 'jadoo_bookings';

export function getBookings(): Booking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking) {
  const list = getBookings();
  list.unshift(booking);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function removeBooking(id: string) {
  const list = getBookings().filter((b) => b.id !== id);
  localStorage.setItem(KEY, JSON.stringify(list));
}
