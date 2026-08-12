import NextAuth, { type DefaultSession } from 'next-auth';
import { JWT as DefaultJWT } from 'next-auth/jwt';

export type UserRole = 'CUSTOMER' | 'VET' | 'ADMIN';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      phoneNumber?: string | null;
      isVerified: boolean;
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    role: UserRole;
    phoneNumber?: string | null;
    isVerified: boolean;
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id?: string;
    role?: UserRole;
    phoneNumber?: string | null;
    isVerified?: boolean;
  }
}
