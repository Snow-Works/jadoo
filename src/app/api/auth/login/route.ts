/**
Validates a demo account against the hardcoded list and, on success,
POST /api/auth/login

Validates a demo account against the hardcoded list and, on success,
mints a signed session cookie (via signSession). Signup users live
in localStorage on the client — this endpoint is only for the
pre-seeded demo accounts.

Demo credentials:
  test@jadoo.com   / password123
  admin@jadoo.com  / admin123
 */

import { NextResponse } from 'next/server';
import {
  signSession,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
} from '@/lib/auth/session';

const DEMO_ACCOUNTS: Record<string, { password: string; name: string }> = {
  'test@jadoo.com': { password: 'password123', name: 'Test User' },
  'admin@jadoo.com': { password: 'admin123', name: 'Admin' },
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simulate DB lookup latency so the login button's loading state is visible
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const key = String(email || '')
      .trim()
      .toLowerCase();
    const account = DEMO_ACCOUNTS[key];

    if (!account || account.password !== password) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Mint the cookie and attach it to the response
    const token = await signSession({ email: key, name: account.name });
    const res = NextResponse.json({
      message: 'Login successful',
      user: { email: key, name: account.name },
    });
    res.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE,
    });
    return res;
  } catch {
    return NextResponse.json(
      { message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
