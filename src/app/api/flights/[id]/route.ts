/**
Returns a single flight by ID. Used by the booking page to load the
flight the user selected on the search page.
 *
Why a dedicated endpoint instead of importing the flights array onthe client? Bundle size. Importing the full flights dataset into a client component would ship every flight to every browser. Fetching
one flight keeps the client lean and simulates a real backend.

Next.js 16: dynamic `params` is a Promise and must be awaited.
 */

import { NextResponse } from 'next/server';
import { generateFlights } from '@/lib/data/flights';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  // Simulate a little network latency so loading states are visible
  await new Promise((resolve) => setTimeout(resolve, 300));

  const flight = generateFlights().find((f) => f.id === id);

  if (!flight) {
    return NextResponse.json({ message: 'Flight not found' }, { status: 404 });
  }

  return NextResponse.json({ flight });
}
