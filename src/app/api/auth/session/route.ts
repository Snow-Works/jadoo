/**
POST   /api/auth/session  → mint a signed session cookie
DELETE /api/auth/session  → clear the session cookie (logout)

Trust model for this portfolio project:
- Signup users live in the browser's localStorage, not on the server
- The client verifies the password BEFORE calling this endpoint
- This endpoint's job is only to mint an HMAC-signed cookie, so middleware can enforce route protection server-side
 
This is fine for a demo — in production you'd validate credentials
against a database here instead.
 */

import { NextResponse } from 'next/server';
import {
  signSession,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE,
} from '@/lib/auth/session';

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json();
    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 }
      );
    }
    const token = await signSession({
      email: email.trim().toLowerCase(),
      name: (name || email.split('@')[0]).trim(),
    });

    const res = NextResponse.json({ ok: true });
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
    return NextResponse.json({ message: 'Bad request' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return res;
}
