import NextAuth from 'next-auth';
import { authConfig } from '@/auth.config';
import { NextResponse } from 'next/server';

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth?.user;
  const userRole = req.auth?.user?.role;
  const pathname = nextUrl.pathname;

  const isAuthRoute = pathname.startsWith('/auth/login') || pathname.startsWith('/auth/register') || pathname.startsWith('/auth/forgot-password');
  const isAdminRoute = pathname.startsWith('/admin');
  const isVetRoute = pathname.startsWith('/vet');
  const isCustomerRoute =
    pathname.startsWith('/customer') ||
    pathname.startsWith('/pets') ||
    pathname.startsWith('/prescriptions');

  // 1. If user is logged in and trying to access auth pages (login/register), redirect to their home/dashboard
  if (isAuthRoute && isLoggedIn) {
    if (userRole === 'ADMIN') {
      return NextResponse.redirect(new URL('/admin', nextUrl));
    }
    if (userRole === 'VET') {
      return NextResponse.redirect(new URL('/vet-consult', nextUrl));
    }
    return NextResponse.redirect(new URL('/pets', nextUrl));
  }

  // 2. Protect Admin routes (Only Role: ADMIN)
  if (isAdminRoute) {
    if (!isLoggedIn) {
      return NextResponse.redirect(
        new URL(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`, nextUrl)
      );
    }
    if (userRole !== 'ADMIN') {
      // Forbidden: redirect to unauthorized or home
      return NextResponse.redirect(new URL('/?error=ForbiddenAccess', nextUrl));
    }
  }

  // 3. Protect Vet routes (Role: VET or ADMIN)
  if (isVetRoute) {
    if (!isLoggedIn) {
      return NextResponse.redirect(
        new URL(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`, nextUrl)
      );
    }
    if (userRole !== 'VET' && userRole !== 'ADMIN') {
      return NextResponse.redirect(new URL('/?error=ForbiddenVetAccess', nextUrl));
    }
  }

  // 4. Protect Customer Private routes
  if (isCustomerRoute) {
    if (!isLoggedIn) {
      return NextResponse.redirect(
        new URL(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`, nextUrl)
      );
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth endpoints)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files with extensions
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
