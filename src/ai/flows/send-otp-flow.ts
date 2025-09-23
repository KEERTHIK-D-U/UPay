'use server';

/**
 * @fileOverview Generates and "sends" a One-Time Password (OTP) for login.
 *
 * - sendOtp - Generates a 4-digit OTP.
 * - SendOtpInput - Input for the OTP flow (email).
 * - SendOtpOutput - Output for the OTP flow (the generated OTP).
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const SendOtpInputSchema = z.object({
  email: z.string().email().describe('The email address to send the OTP to.'),
  otp: z.string().length(4).describe('The 4-digit code to include in the email.'),
});

const SendOtpOutputSchema = z.object({
  otp: z.string().length(4).describe('The generated 4-digit OTP.'),
});
export type SendOtpOutput = z.infer<typeof SendOtpOutputSchema>;

// This is the input type for the exported function.
const PublicSendOtpInputSchema = z.object({
    email: z.string().email().describe('The email address to send the OTP to.'),
});
export type SendOtpInput = z.infer<typeof PublicSendOtpInputSchema>;


const sendOtpPrompt = ai.definePrompt({
    name: 'sendOtpPrompt',
    input: { schema: SendOtpInputSchema },
    prompt: `
      You are an email generation service.
      Generate a plain text email for a one-time password (OTP) login.

      To: {{{email}}}
      Subject: Your UPay Login Code

      Body:
      Your UPay login code is: {{{otp}}}

      This code will expire in 10 minutes.

      If you did not request this code, you can safely ignore this email.
    `,
});

export async function sendOtp(input: SendOtpInput): Promise<SendOtpOutput> {
  return sendOtpFlow(input);
}

const sendOtpFlow = ai.defineFlow(
  {
    name: 'sendOtpFlow',
    inputSchema: PublicSendOtpInputSchema,
    outputSchema: SendOtpOutputSchema,
  },
  async ({ email }) => {
    // Generate a random 4-digit number
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    const emailContent = await sendOtpPrompt({ email, otp });

    console.log(`
      ================================
      OTP for ${email}: ${otp}
      (This is a simulation. In a real app, this would be emailed to the user.)

      Generated Email Content:
      ---
      ${emailContent.output}
      ---
      ================================
    `);

    // In a real application, you would use a service like SendGrid or AWS SES
    // to actually send the email with the content from `emailContent.output`.

    return { otp };
  }
);
