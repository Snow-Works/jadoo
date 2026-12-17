import { NextResponse } from 'next/server';
import { generateFlights } from '@/lib/data/flights';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const from = searchParams.get('from')?.toUpperCase() ?? '';
  const to = searchParams.get('to')?.toUpperCase() ?? '';
  const cabin = searchParams.get('cabin') ?? 'economy';

  // Simulate network latency so the skeleton loading state is testable
  await new Promise((resolve) => setTimeout(resolve, 500));

  const all = generateFlights();
  const flights = all.filter((f) => {
    const matchesRoute =
      (!from || f.fromCode === from) && (!to || f.toCode === to);
    const matchesCabin = f.cabinClass === cabin;
    return matchesRoute && matchesCabin;
  });

  return NextResponse.json({ flights, count: flights.length });
}
