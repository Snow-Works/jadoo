/** POST /api/bookings — create a booking.
 *
Security:
- Session is verified here (middleware doesn't cover /api routes,
and we want a 401 JSON response instead of a redirect for API calls)
- The total price is RECOMPUTED on the server — the client never
sends the price, so it can't be tampered with
- Seats must match passengers count and match the expected format
- Flight must exist on the server

Returns { booking } with status 201 on success.
 */

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { generateFlights } from '@/lib/data/flights';
import { verifySession, SESSION_COOKIE_NAME } from '@/lib/auth/session';
import type { Booking, Passenger, PaymentMethod } from '@/types/booking';

interface RequestBody {
  flightId: string;
  date: string;
  passengers: Passenger[];
  seats: string[];
  paymentMethod: PaymentMethod;
}

const TAX_RATE = 0.075;
const SERVICE_FEE = 25;

/** Generate a booking reference like "JDOO-7K3P9A". */
function generateReference(): string {
  // Excludes confusing characters (0/O, 1/I, L) so users can read it back
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `JDOO-${code}`;
}

/** Server-side payload validation. Returns error string or null. */
function validate(body: RequestBody): string | null {
  if (!body.flightId || typeof body.flightId !== 'string')
    return 'Missing flightId';
  if (!body.date || !/^\d{4}-\d{2}-\d{2}$/.test(body.date))
    return 'Invalid date';
  if (!Array.isArray(body.passengers) || body.passengers.length === 0)
    return 'At least one passenger is required';
  if (body.passengers.length > 9) return 'Maximum 9 passengers per booking';
  if (
    !Array.isArray(body.seats) ||
    body.seats.length !== body.passengers.length
  )
    return 'Seats must match passenger count';
  if (body.paymentMethod !== 'card' && body.paymentMethod !== 'paypal')
    return 'Invalid payment method';

  // Validate seat codes look plausible (row 1-99, letter A-F)
  for (const seat of body.seats) {
    if (!/^\d{1,2}[A-F]$/.test(seat)) return `Invalid seat code: ${seat}`;
  }

  // Validate each passenger
  for (const p of body.passengers) {
    if (!p.firstName?.trim() || !p.lastName?.trim())
      return 'Passenger name is required';
    if (!p.email?.includes('@')) return 'Valid passenger email is required';
    if (!p.phone?.trim()) return 'Passenger phone is required';
    if (!p.passport?.trim()) return 'Passport number is required';
    if (!p.dateOfBirth) return 'Date of birth is required';
  }

  return null;
}

export async function POST(request: Request) {
  // 1. Verify session — must be logged in to book
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);
  if (!session) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  try {
    const body: RequestBody = await request.json();

    // 2. Validate payload
    const err = validate(body);
    if (err) return NextResponse.json({ message: err }, { status: 400 });

    // 3. Look up flight on the server (never trust the client)
    const flight = generateFlights().find((f) => f.id === body.flightId);
    if (!flight) {
      return NextResponse.json(
        { message: 'Flight no longer available' },
        { status: 404 }
      );
    }

    // 4. Check seat availability
    if (body.passengers.length > flight.seatsLeft) {
      return NextResponse.json(
        { message: `Only ${flight.seatsLeft} seats left on this flight` },
        { status: 409 }
      );
    }

    // 5. Recompute price server-side — client never sends price
    const subtotal = flight.price * body.passengers.length;
    const tax = Math.round(subtotal * TAX_RATE);
    const totalPrice = subtotal + tax + SERVICE_FEE;

    // 6. Assemble the booking
    const booking: Booking = {
      reference: generateReference(),
      flightId: flight.id,
      flight: {
        airline: flight.airline,
        flightNumber: flight.flightNumber,
        fromCode: flight.fromCode,
        toCode: flight.toCode,
        departTime: flight.departTime,
        arriveTime: flight.arriveTime,
        durationMinutes: flight.durationMinutes,
        cabinClass: flight.cabinClass,
        price: flight.price,
      },
      date: body.date,
      passengers: body.passengers,
      seats: body.seats,
      totalPrice,
      paymentMethod: body.paymentMethod,
      userEmail: session.email,
      bookedAt: new Date().toISOString(),
      status: 'confirmed',
    };

    // Simulate DB write latency
    await new Promise((r) => setTimeout(r, 800));

    return NextResponse.json({ booking }, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: 'Invalid JSON payload' },
      { status: 400 }
    );
  }
}
