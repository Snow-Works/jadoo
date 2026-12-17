import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simulate a database delay (like a real backend would have)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // MOCK AUTHENTICATION LOGIC
    // In a real app, you would query your database here.
    if (email === 'test@jadoo.com' && password === 'password123') {
      return NextResponse.json(
        { message: 'Login successful', user: { name: 'Test User', email } },
        { status: 200 }
      );
    }

    // If credentials don't match
    return NextResponse.json(
      { message: 'Invalid email or password' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
