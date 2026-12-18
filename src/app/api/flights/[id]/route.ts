// Backend build for single flight booking

import { NextResponse } from 'next/server';
import { generateFlights } from '@/lib/data/flights';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const flight = generateFlights().find((f) => f.id === id);

  if (!flight) {
    return NextResponse.json({ message: 'Flight not found' }, { status: 404 });
  }

  return NextResponse.json({ flight });
}
