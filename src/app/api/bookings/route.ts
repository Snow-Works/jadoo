// Backend: booking API for the routing
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (
      !body.flightId ||
      !Array.isArray(body.passengers) ||
      body.passengers.length === 0
    ) {
      return NextResponse.json(
        { message: 'Invalid booking payload' },
        { status: 400 }
      );
    }

    // Simulate processing time
    await new Promise((r) => setTimeout(r, 800));

    const reference = `JD-${Math.random()
      .toString(36)
      .slice(2, 8)
      .toUpperCase()}`;

    return NextResponse.json(
      { reference, status: 'confirmed' },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
