'use server';

/**
 * @fileOverview Simulates fraud detection during a payment.
 *
 * - simulateFraudDetection - A function that simulates fraud detection and returns a risk assessment.
 * - FraudDetectionInput - The input type for the simulateFraudDetection function.
 * - FraudDetectionOutput - The return type for the simulateFraudDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FraudDetectionInputSchema = z.object({
  transactionAmount: z
    .number()
    .describe('The amount of the transaction.'),
  transactionType: z
    .string()
    .describe('The type of the transaction (e.g., online, in-store).'),
  userLocation: z
    .string()
    .describe('The current location of the user.'),
  recipientAccountAge: z
    .number()
    .describe('The age of the recipient account in days.'),
});
export type FraudDetectionInput = z.infer<typeof FraudDetectionInputSchema>;

const FraudDetectionOutputSchema = z.object({
  isFraudulent: z
    .boolean()
    .describe('Whether the transaction is likely fraudulent.'),
  fraudReason: z
    .string()
    .describe('The reason why the transaction is flagged as fraudulent.'),
});
export type FraudDetectionOutput = z.infer<typeof FraudDetectionOutputSchema>;

export async function simulateFraudDetection(
  input: FraudDetectionInput
): Promise<FraudDetectionOutput> {
  return fraudDetectionFlow(input);
}

const fraudDetectionPrompt = ai.definePrompt({
  name: 'fraudDetectionPrompt',
  input: {schema: FraudDetectionInputSchema},
  output: {schema: FraudDetectionOutputSchema},
  prompt: `You are a fraud detection expert.
  You are assessing a transaction for potential fraud.
  Based on the following information, determine if the transaction is fraudulent and explain why.

  Transaction Amount: {{transactionAmount}}
  Transaction Type: {{transactionType}}
  User Location: {{userLocation}}
  Recipient Account Age: {{recipientAccountAge}} days

  Respond in a JSON format.
  Include whether the transaction is likely fraudulent (isFraudulent) and the reason why (fraudReason).
`,
});

const fraudDetectionFlow = ai.defineFlow(
  {
    name: 'fraudDetectionFlow',
    inputSchema: FraudDetectionInputSchema,
    outputSchema: FraudDetectionOutputSchema,
  },
  async input => {
    const {output} = await fraudDetectionPrompt(input);
    return output!;
  }
);
