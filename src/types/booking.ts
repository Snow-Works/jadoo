/** Booking flow types.

Extended in Phase 5D to cover the payment step and the Booking
object returned by POST /api/bookings.
 */

export interface Passenger {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passport: string;
  dateOfBirth: string; // ISO date string YYYY-MM-DD
}

export type PaymentMethod = 'card' | 'paypal';

/**
Snapshot of the flight captured at booking time.

Why snapshot instead of just storing flightId and re-fetching later?
A booking is a contract. If the airline changes the price tomorrow,
the user should still see what they agreed to pay. Snapshots freeze
the price and flight details at the moment of purchase.
 */

export interface BookedFlightSnapshot {
  airline: string;
  flightNumber: string;
  fromCode: string;
  toCode: string;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  cabinClass: string;
  price: number;
}

export interface Booking {
  /** Human-readable reference like "JDOO-7K3P9A". Generated server-side. */
  reference: string;
  flightId: string;
  flight: BookedFlightSnapshot;
  date: string; // ISO date YYYY-MM-DD
  passengers: Passenger[];
  seats: string[]; // one per passenger, same order
  totalPrice: number; // computed server-side
  paymentMethod: PaymentMethod;
  userEmail: string; // which logged-in user owns this booking
  bookedAt: string; // ISO timestamp
  status: 'confirmed';
}
