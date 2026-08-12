import NextAuth from 'next-auth';
import { PrismaAdapter } from '@auth/prisma-adapter';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { LoginSchema } from '@/lib/validations/auth';
import { authConfig } from '@/auth.config';

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(db),
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 Days session lifetime
  },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || 'super_secret_enterprise_jwt_encryption_key_2026_petmeds',
  ...authConfig,
  providers: [
    ...authConfig.providers,
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials);

        if (!validatedFields.success) {
          return null;
        }

        const { email, password } = validatedFields.data;

        try {
          // Look up user in PostgreSQL via Prisma
          const user = await (db as any).user.findUnique({
            where: { email },
          });

          if (!user || !user.passwordHash) {
            return null;
          }

          // Cryptographic timing-safe bcrypt comparison
          const passwordsMatch = await bcrypt.compare(password, user.passwordHash);

          if (!passwordsMatch) {
            return null;
          }

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
            role: user.role,
            phoneNumber: user.phoneNumber,
            isVerified: user.isVerified,
          };
        } catch (error) {
          console.error('Credentials authorization error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      // 1-Click Social Login (Google & Apple OAuth) with Secure Account Linking
      if (account && (account.provider === 'google' || account.provider === 'apple')) {
        if (!user.email) return false;

        try {
          const existingUser = await (db as any).user.findUnique({
            where: { email: user.email },
            include: { accounts: true },
          });

          if (existingUser) {
            // Check if this provider is already linked
            const isAlreadyLinked = existingUser.accounts?.some(
              (acc: any) => acc.provider === account.provider
            );

            if (!isAlreadyLinked) {
              await (db as any).account.create({
                data: {
                  userId: existingUser.id,
                  type: account.type,
                  provider: account.provider,
                  providerAccountId: account.providerAccountId,
                  access_token: account.access_token,
                  refresh_token: account.refresh_token,
                  expires_at: account.expires_at,
                  token_type: account.token_type,
                  scope: account.scope,
                  id_token: account.id_token,
                  session_state: account.session_state ? String(account.session_state) : null,
                },
              });
            }

            // Ensure user object has correct role for the subsequent JWT callback
            user.role = existingUser.role;
            user.phoneNumber = existingUser.phoneNumber;
            user.isVerified = existingUser.isVerified;
          }
        } catch (error) {
          console.error('OAuth secure account linking error:', error);
        }
      }
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.phoneNumber = user.phoneNumber;
        token.isVerified = user.isVerified;
      }

      // Handle client-side session mutation updates
      if (trigger === 'update' && session?.user) {
        token.name = session.user.name;
        token.role = session.user.role;
        token.phoneNumber = session.user.phoneNumber;
        token.isVerified = session.user.isVerified;
      }

      return token;
    },

    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as any) || 'CUSTOMER';
        session.user.phoneNumber = token.phoneNumber as string | null;
        session.user.isVerified = (token.isVerified as boolean) || false;
      }
      return session;
    },
  },
});
