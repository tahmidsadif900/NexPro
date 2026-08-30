import type { NextAuthConfig } from 'next-auth';
import Google from 'next-auth/providers/google';
import Apple from 'next-auth/providers/apple';

/**
 * Edge-safe auth config — shared by:
 *  - middleware.ts (role-based access control, no database access)
 *  - auth.ts (full runtime config + credentials provider)
 *
 * The jwt/session callbacks here must stay edge-compatible (pure token
 * manipulation, no DB calls) so the middleware can decode the role.
 */
export const authConfig = {
  // Self-hosted deployment (works behind any reverse proxy).
  // Required in the Edge middleware for production — without it every
  // session is rejected with "UntrustedHost" and auth silently fails open/closed.
  trustHost: true,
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
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30-day session lifetime
  },
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = (user as any).id;
        token.role = (user as any).role;
        token.phoneNumber = (user as any).phoneNumber;
        token.isVerified = (user as any).isVerified;
      }

      if (trigger === 'update' && session?.user) {
        token.name = session.user.name;
        token.role = (session.user as any).role;
        token.phoneNumber = (session.user as any).phoneNumber;
        token.isVerified = (session.user as any).isVerified;
      }

      return token;
    },

    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = (token.id as string) || '';
        session.user.role = (token.role as any) || 'CUSTOMER';
        session.user.phoneNumber = (token.phoneNumber as string | null) || null;
        session.user.isVerified = (token.isVerified as boolean) || false;
      }
      return session;
    },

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
} satisfies NextAuthConfig;
