/** Route protection middleware.

Runs before every request that matches `config.matcher` below.
If the path is /booking or /dashboard and there's no valid
jadoo_session cookie, redirect to /login?redirect=<original path>.

Everything else (landing, /flights, /login) stays public.
 */

import { NextResponse, type NextRequest } from 'next/server';
import { verifySession, SESSION_COOKIE_NAME } from '@/lib/auth/session';

const PROTECTED = ['/booking', '/dashboard'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED.some(
    (p) => pathname === p || pathname.startsWith(p + '/')
  );
  if (!isProtected) return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySession(token);

  if (!session) {
    // Preserve the full original URL (path + query) so the login page
    // can bounce the user back after they authenticate.
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.search = `?redirect=${encodeURIComponent(pathname + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

/**
Only run middleware on these paths.
`/booking/:path*` matches `/booking` itself plus any subpath.
 */
export const config = {
  matcher: ['/booking/:path*', '/dashboard/:path*'],
};
