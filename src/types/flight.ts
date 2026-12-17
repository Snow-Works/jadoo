export interface Airport {
  code: string;
  city: string;
  country: string;
}

export type CabinClass = 'economy' | 'business' | 'first';

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  fromCode: string;
  toCode: string;
  departTime: string;
  arriveTime: string;
  durationMinutes: number;
  stops: number;
  price: number;
  cabinClass: CabinClass;
  seatsLeft: number;
  baggage: string;
}
