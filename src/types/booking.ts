export interface Passenger {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passport: string;
  nationality: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
}

export interface BookingFlightInfo {
  airline: string;
  flightNumber: string;
  fromCode: string;
  toCode: string;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  cabinClass: string;
  date: string;
}

export interface Booking {
  id: string;
  createdAt: string;
  flightId: string;
  flight: BookingFlightInfo;
  passengers: Passenger[];
  contact: ContactDetails;
  seats: string[];
  seatFee: number;
  basePrice: number;
  total: number;
  status: 'confirmed';
}
