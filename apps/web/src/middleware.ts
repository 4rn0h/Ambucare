import { NextRequest, NextResponse } from 'next/server';

const protectedRoots = [
  '/dashboard',
  '/bookings',
  '/patients',
  '/payments',
  '/reports',
];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtected = protectedRoots.some(
    (root) => pathname === root || pathname.startsWith(`${root}/`),
  );
  const forwardedHeaders = new Headers(request.headers);
  forwardedHeaders.set('x-demo-path', pathname);

  if (isProtected && !request.cookies.has('ambucare_demo_session')) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.searchParams.set(
      'next',
      `${pathname}${request.nextUrl.search}`,
    );
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next({ request: { headers: forwardedHeaders } });
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/bookings/:path*',
    '/patients/:path*',
    '/payments/:path*',
    '/reports/:path*',
  ],
};
