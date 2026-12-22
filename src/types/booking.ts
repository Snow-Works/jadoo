/** Booking flow types.

Phase 5B only needs `Passenger`. Later phases will add `Booking`,
`PaymentMethod`, etc. Keeping this file small on purpose.
 */

export interface Passenger {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passport: string;
  dateOfBirth: string; // ISO date string YYYY-MM-DD
}
