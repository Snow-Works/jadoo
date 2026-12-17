export interface Airport {
  code: string;
  city: CodecState;
  country: string;
}

export type CabinClass = 'economy' | 'business' | 'first';

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  fromCode: string;
  toCode: string;
  departTime: string; // "HH:MM" local
  arriveTime: string; // "HH:MM" local
  durationMinutes: number;
  stops: number;
  price: number;
  cabinClass: CabinClass;
  seatsLeft: number;
  baggage: string;
}
