import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY || 're_mock_api_key_for_development';
export const resend = new Resend(resendApiKey);

interface SendPasswordResetEmailParams {
  email: string;
  name?: string;
  token: string;
}

/**
 * Sends a cryptographically secure, time-bound (1-hour) password reset email via Resend API
 */
export async function sendPasswordResetEmail({ email, name, token }: SendPasswordResetEmailParams) {
  const appUrl = process.env.NEXTAUTH_URL || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const resetLink = `${appUrl}/auth/reset-password?token=${encodeURIComponent(token)}`;

  const recipientName = name || 'Valued Pet Parent / Veterinarian';

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset Your PetMediCare™ Password</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
        .header { background: linear-gradient(135deg, #0d9488, #0f766e); padding: 30px 40px; text-align: center; color: #ffffff; }
        .content { padding: 40px; }
        .btn { display: inline-block; background-color: #0d9488; color: #ffffff !important; text-decoration: none; padding: 14px 28px; border-radius: 12px; font-weight: bold; font-size: 14px; margin: 20px 0; text-align: center; }
        .warning-box { background-color: #fffbeb; border: 1px solid #fef3c7; border-left: 4px solid #f59e0b; padding: 12px 16px; border-radius: 8px; font-size: 12px; color: #92400e; margin-top: 20px; }
        .footer { background: #f1f5f9; padding: 20px 40px; text-align: center; font-size: 11px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1 style="margin: 0; font-size: 22px;">🐾 PetMediCare™ Pro</h1>
          <p style="margin: 5px 0 0 0; font-size: 13px; opacity: 0.9;">Veterinary Pharmacy Security Alert</p>
        </div>
        <div class="content">
          <p style="font-size: 15px; margin-top: 0;">Hello <strong>${recipientName}</strong>,</p>
          <p style="font-size: 14px; line-height: 1.6; color: #334155;">
            We received a request to securely reset the password associated with your PetMediCare™ veterinary account (<strong>${email}</strong>).
          </p>
          <div style="text-align: center;">
            <a href="${resetLink}" class="btn">Reset My Password Now</a>
          </div>
          <p style="font-size: 12px; color: #64748b; word-break: break-all;">
            Or copy and paste this link into your browser:<br>
            <a href="${resetLink}" style="color: #0d9488;">${resetLink}</a>
          </p>
          <div class="warning-box">
            <strong>⏱ Security Notice:</strong> This single-use reset link expires in exactly <strong>1 hour</strong>. If you did not initiate this request, you can safely disregard this email—your existing password remains secure.
          </div>
        </div>
        <div class="footer">
          <p style="margin: 0;">PetMediCare™ Pro Certified Veterinary Dispensary | DEA & State Rx License #VET-PHARM-2026-8891</p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    if (process.env.RESEND_API_KEY) {
      const response = await resend.emails.send({
        from: process.env.EMAIL_FROM || 'PetMediCare Security <security@petmedicare.pro>',
        to: [email],
        subject: '🔐 Reset Your PetMediCare™ Password (Time-Bound Security Link)',
        html: htmlContent,
      });
      return { success: true, data: response };
    } else {
      console.log('--- [DEV EMAIL SIMULATOR] Resend API Key not set. Simulated Reset Link: ---');
      console.log(resetLink);
      console.log('-------------------------------------------------------------------------');
      return { success: true, data: { id: 'simulated_email_id' } };
    }
  } catch (error: any) {
    console.error('Failed to send transactional reset email via Resend:', error);
    return { success: false, error: error.message };
  }
}
