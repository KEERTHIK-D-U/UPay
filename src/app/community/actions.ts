'use server';

import {
  simulateFraudScenario,
  type SimulateFraudScenarioOutput,
} from '@/ai/flows/community-awareness-chatbot';
import { z } from 'zod';

const ChatbotSchema = z.object({
  fraudType: z.string(),
});

export type ChatbotState = {
  result?: SimulateFraudScenarioOutput;
  error?: string;
  timestamp?: number;
};

export async function generateScenario(
  prevState: ChatbotState,
  formData: FormData
): Promise<ChatbotState> {
  try {
    const validatedFields = ChatbotSchema.safeParse({
      fraudType: formData.get('fraudType'),
    });

    if (!validatedFields.success) {
      return {
        error: 'Invalid fraud type selected.',
      };
    }

    const result = await simulateFraudScenario({
      fraudType: validatedFields.data.fraudType,
      userProfile: 'A 65-year-old retired individual, new to smartphones, living in a rural area.',
      tone: 'Urgent and slightly aggressive',
      language: 'English with some local language phrases mixed in',
    });

    return {
      result,
      timestamp: Date.now(), // Add timestamp to ensure state update
    };
  } catch (e) {
    console.error(e);
    return {
      error: 'Failed to generate a scenario. Please try again.',
    };
  }
}
