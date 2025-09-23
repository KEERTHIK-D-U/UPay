'use server';

/**
 * @fileOverview A community awareness chatbot that simulates fraud calls/messages to educate users.
 *
 * - simulateFraudScenario - A function that generates a simulated fraud scenario.
 * - SimulateFraudScenarioInput - The input type for the simulateFraudScenario function.
 * - SimulateFraudScenarioOutput - The return type for the simulateFraudScenario function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateFraudScenarioInputSchema = z.object({
  userProfile: z
    .string()
    .describe('Brief profile of the user, including age, tech savviness, and financial status.'),
  fraudType: z
    .string()
    .describe(
      'The type of fraud to simulate (e.g., phishing, vishing, smishing, romance scam).'
    ),
  tone: z
    .string()
    .default('Neutral')
    .describe(
      'The tone of the simulated fraud attempt (e.g., aggressive, urgent, friendly).'
    ),
  language: z
    .string()
    .default('English')
    .describe('The language of the simulated fraud attempt.'),
});
export type SimulateFraudScenarioInput = z.infer<typeof SimulateFraudScenarioInputSchema>;

const SimulateFraudScenarioOutputSchema = z.object({
  scenario: z
    .string()
    .describe(
      'A detailed simulated fraud scenario, including the fraudster persona, method of contact (e.g., phone call, SMS), and the fraudulent request.'
    ),
  redFlags: z
    .array(z.string())
    .describe('A list of red flags present in the scenario that the user should watch out for.'),
});
export type SimulateFraudScenarioOutput = z.infer<typeof SimulateFraudScenarioOutputSchema>;

export async function simulateFraudScenario(
  input: SimulateFraudScenarioInput
): Promise<SimulateFraudScenarioOutput> {
  return simulateFraudScenarioFlow(input);
}

const simulateFraudScenarioPrompt = ai.definePrompt({
  name: 'simulateFraudScenarioPrompt',
  input: {schema: SimulateFraudScenarioInputSchema},
  output: {schema: SimulateFraudScenarioOutputSchema},
  prompt: `You are an expert in creating realistic fraud scenarios for training purposes.

  Based on the user profile, fraud type, tone, and language, create a detailed simulated fraud scenario.

  User Profile: {{{userProfile}}}
  Fraud Type: {{{fraudType}}}
  Tone: {{{tone}}}
  Language: {{{language}}}

  The scenario should be realistic and engaging, designed to educate the user on how to identify and avoid fraud.
  Include specific details about the fraudster's persona, the method of contact (e.g., phone call, SMS), and the fraudulent request.

  Also, identify and list the red flags present in the scenario that the user should watch out for.
  These red flags should be specific to the scenario and easily recognizable.

  Ensure the scenario and red flags are appropriate for the user's language.
  `, // eslint-disable-line max-len
});

const simulateFraudScenarioFlow = ai.defineFlow(
  {
    name: 'simulateFraudScenarioFlow',
    inputSchema: SimulateFraudScenarioInputSchema,
    outputSchema: SimulateFraudScenarioOutputSchema,
  },
  async input => {
    const {output} = await simulateFraudScenarioPrompt(input);
    return output!;
  }
);
