import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// We cannot read the backend HttpOnly token cookie from this origin.
// Use a same-origin non-HttpOnly marker cookie (auth=1) set by the client after login
// to drive simple route protection. Actual API auth uses the backend cookie.
export async function middleware(request: NextRequest) {
  const authFlag = request.cookies.get('auth')?.value;
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');

  if (isAuthRoute) {
    if (authFlag === '1') {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  if (authFlag !== '1') {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
