'use server';

/**
 * @fileOverview Generates and "sends" a One-Time Password (OTP) for login.
 *
 * - sendOtp - Generates a 4-digit OTP.
 * - SendOtpInput - Input for the OTP flow (email).
 * - SendOtpOutput - Output for the OTP flow (the generated OTP).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// In a real application, this would use a service like SendGrid or AWS SES
// to actually send the email. For this demo, we will just return the OTP
// to the client to simulate the process.

const SendOtpInputSchema = z.object({
  email: z.string().email().describe('The email address to send the OTP to.'),
});
export type SendOtpInput = z.infer<typeof SendOtpInputSchema>;

const SendOtpOutputSchema = z.object({
  otp: z.string().length(4).describe('The generated 4-digit OTP.'),
});
export type SendOtpOutput = z.infer<typeof SendOtpOutputSchema>;

export async function sendOtp(input: SendOtpInput): Promise<SendOtpOutput> {
  return sendOtpFlow(input);
}

const sendOtpFlow = ai.defineFlow(
  {
    name: 'sendOtpFlow',
    inputSchema: SendOtpInputSchema,
    outputSchema: SendOtpOutputSchema,
  },
  async ({ email }) => {
    // Generate a random 4-digit number
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    console.log(`
      ================================
      OTP for ${email}: ${otp}
      (This is a simulation. In a real app, this would be emailed to the user.)
      ================================
    `);

    // Here, you would integrate with an email sending service.
    // For example: await sendEmail({ to: email, subject: 'Your UPay Login Code', body: `Your code is ${otp}` });

    return { otp };
  }
);
