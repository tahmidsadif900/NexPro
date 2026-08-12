import { z } from 'zod';

// Strong Password Regex: Minimum 8 characters, at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Phone number regex (international / E.164 or local format)
const phoneRegex = /^\+?[1-9]\d{1,14}$|^01[3-9]\d{8}$/;

export const RegisterSchema = z.object({
  name: z.string().min(2, { message: 'Full name must be at least 2 characters.' }).max(100),
  email: z.string().email({ message: 'Please provide a valid email address.' }).toLowerCase().trim(),
  phoneNumber: z.string().regex(phoneRegex, { message: 'Please provide a valid phone number (e.g. +8801711234567 or 01711234567).' }),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters long.' })
    .regex(passwordRegex, {
      message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&).',
    }),
  role: z.enum(['CUSTOMER', 'VET', 'ADMIN']).default('CUSTOMER'),
});

export const LoginSchema = z.object({
  email: z.string().email({ message: 'Please provide a valid email address.' }).toLowerCase().trim(),
  password: z.string().min(1, { message: 'Password is required.' }),
  rememberMe: z.boolean().optional().default(false),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Please provide a valid email address.' }).toLowerCase().trim(),
});

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, { message: 'A valid reset token is required.' }),
  password: z
    .string()
    .min(8, { message: 'Password must be at least 8 characters long.' })
    .regex(passwordRegex, {
      message: 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&).',
    }),
  confirmPassword: z.string().min(1, { message: 'Please confirm your new password.' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match.',
  path: ['confirmPassword'],
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
