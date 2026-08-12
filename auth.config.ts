import type { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';
import Apple from 'next-auth/providers/apple';

export const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET || '',
      allowDangerousEmailAccountLinking: true,
    }),
    Apple({
      clientId: process.env.AUTH_APPLE_ID || process.env.APPLE_ID || '',
      clientSecret: process.env.AUTH_APPLE_SECRET || process.env.APPLE_SECRET || '',
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  pages: {
    signIn: '/auth/login',
    signOut: '/',
    error: '/auth/error',
    newUser: '/pets',
  },
  callbacks: {
    // Edge-safe authorized check for middleware
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const userRole = auth?.user?.role;
      const pathname = nextUrl.pathname;

      // Protected Role-Based Access Control (RBAC)
      if (pathname.startsWith('/admin')) {
        return isLoggedIn && userRole === 'ADMIN';
      }

      if (pathname.startsWith('/vet')) {
        return isLoggedIn && (userRole === 'VET' || userRole === 'ADMIN');
      }

      if (pathname.startsWith('/customer') || pathname.startsWith('/pets') || pathname.startsWith('/prescriptions')) {
        return isLoggedIn;
      }

      return true;
    },
  },
};
