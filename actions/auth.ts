'use server';

import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { AuthError } from 'next-auth';
import { db } from '@/lib/db';
import { signIn, signOut } from '@/auth';
import { sendPasswordResetEmail } from '@/lib/mail';
import { seedIfEmpty } from '@/lib/seed';
import {
  RegisterSchema,
  LoginSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  RegisterInput,
  LoginInput,
  ForgotPasswordInput,
  ResetPasswordInput,
} from '@/lib/validations/auth';

/**
 * 1. Register Action with strict Zod validation & duplicate checks
 */
export async function registerUser(values: RegisterInput) {
  try {
    const validatedFields = RegisterSchema.safeParse(values);

    if (!validatedFields.success) {
      return {
        success: false,
        error: 'Invalid input fields.',
        fieldErrors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { name, email, phoneNumber, password, role } = validatedFields.data;

    // Ensure the database is initialized before any user write
    await seedIfEmpty();

    // Check duplicate email
    const existingEmail = await (db as any).user.findUnique({
      where: { email },
    });

    if (existingEmail) {
      return {
        success: false,
        error: 'An account with this email address already exists. Please log in instead.',
      };
    }

    // Check duplicate phone number
    if (phoneNumber) {
      const existingPhone = await (db as any).user.findUnique({
        where: { phoneNumber },
      });

      if (existingPhone) {
        return {
          success: false,
          error: 'This phone number is already registered with another account.',
        };
      }
    }

    // Secure bcrypt hashing with 12 salt rounds (industry standard)
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Create user in PostgreSQL database
    const newUser = await (db as any).user.create({
      data: {
        name,
        email,
        phoneNumber,
        passwordHash,
        role: role as any,
        isVerified: false,
      },
    });

    return {
      success: true,
      message: 'Veterinary account registered successfully! You can now log in.',
      userId: newUser.id,
    };
  } catch (error: any) {
    console.error('Registration Server Action Error:', error);
    return {
      success: false,
      error: 'A server error occurred during registration. Please try again.',
    };
  }
}

/**
 * 2. Login Action with Credentials Provider
 */
export async function loginUser(values: LoginInput) {
  try {
    const validatedFields = LoginSchema.safeParse(values);

    if (!validatedFields.success) {
      return {
        success: false,
        error: 'Invalid email or password format.',
      };
    }

    const { email, password } = validatedFields.data;

    // Trigger NextAuth credentials sign-in
    await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    // Fetch user to return role for appropriate dashboard redirect
    const user = await (db as any).user.findUnique({
      where: { email },
      select: { role: true },
    });

    return {
      success: true,
      message: 'Authenticated successfully.',
      role: user?.role || 'CUSTOMER',
    };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return {
            success: false,
            error: 'Invalid email or password. Please verify your credentials.',
          };
        default:
          return {
            success: false,
            error: 'Authentication failed. Please try again.',
          };
      }
    }
    throw error;
  }
}

/**
 * 3. Time-Bound (1-Hour) Password Reset Request Action
 */
export async function forgotPassword(values: ForgotPasswordInput) {
  try {
    const validatedFields = ForgotPasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return {
        success: false,
        error: 'Please provide a valid email address.',
      };
    }

    const { email } = validatedFields.data;

    const existingUser = await (db as any).user.findUnique({
      where: { email },
    });

    // Timing-attack mitigation: Always return success message even if email is not found
    if (!existingUser) {
      return {
        success: true,
        message: 'If an account exists with this email, a time-bound reset link has been dispatched.',
      };
    }

    // Generate cryptographically secure 256-bit token
    const token = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 3600 * 1000); // Exactly 1 hour from now

    // Clean up any stale reset tokens for this email
    await (db as any).passwordResetToken.deleteMany({
      where: { email },
    });

    // Save token in PostgreSQL database
    await (db as any).passwordResetToken.create({
      data: {
        email,
        token,
        expires,
      },
    });

    // Send transactional HTML email via Resend API
    await sendPasswordResetEmail({
      email: existingUser.email,
      name: existingUser.name || 'Pet Parent / Doctor',
      token,
    });

    return {
      success: true,
      message: 'If an account exists with this email, a time-bound reset link has been dispatched.',
    };
  } catch (error: any) {
    console.error('Forgot Password Server Action Error:', error);
    return {
      success: false,
      error: 'Failed to process password reset request. Please try again later.',
    };
  }
}

/**
 * 4. Password Reset Validation & Update Action
 */
export async function resetPassword(values: ResetPasswordInput) {
  try {
    const validatedFields = ResetPasswordSchema.safeParse(values);

    if (!validatedFields.success) {
      return {
        success: false,
        error: 'Invalid password format or mismatched confirmation.',
      };
    }

    const { token, password } = validatedFields.data;

    // Look up token in PostgreSQL
    const existingToken = await (db as any).passwordResetToken.findUnique({
      where: { token },
    });

    if (!existingToken) {
      return {
        success: false,
        error: 'Invalid or expired password reset link.',
      };
    }

    // Verify 1-hour expiration
    const hasExpired = new Date(existingToken.expires) < new Date();

    if (hasExpired) {
      // Invalidate expired token
      await (db as any).passwordResetToken.delete({
        where: { id: existingToken.id },
      });
      return {
        success: false,
        error: 'This reset link has expired (valid for 1 hour only). Please request a new link.',
      };
    }

    // Find the corresponding user
    const existingUser = await (db as any).user.findUnique({
      where: { email: existingToken.email },
    });

    if (!existingUser) {
      return {
        success: false,
        error: 'User account not found.',
      };
    }

    // Hash the new password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Update password in database
    await (db as any).user.update({
      where: { id: existingUser.id },
      data: { passwordHash },
    });

    // Immediately consume & invalidate the token to prevent replay attacks
    await (db as any).passwordResetToken.delete({
      where: { id: existingToken.id },
    });

    return {
      success: true,
      message: 'Password updated successfully! You can now log in with your new credentials.',
    };
  } catch (error: any) {
    console.error('Reset Password Server Action Error:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while updating your password.',
    };
  }
}

/**
 * 5. Sign-Out Action
 */
export async function logoutUser() {
  await signOut({ redirectTo: '/' });
}
