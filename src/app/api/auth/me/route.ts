/**
Returns the currently logged-in user (from the session cookie),
GET /api/auth/me


or 401 if there is no valid session. Used by the Navbar to render
the login vs. logged-in state, and by any page that needs to know
"who am I?"
 */

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySession, SESSION_COOKIE_NAME } from '@/lib/auth/session';

export async function GET() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);

  if (!session) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  return NextResponse.json({
    user: { email: session.email, name: session.name },
  });
}
