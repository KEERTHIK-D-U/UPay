'use server';

import {
  simulateFraudDetection,
  type FraudDetectionInput,
} from '@/ai/flows/fraud-detection-simulation';
import type { Transaction } from '@/types';
import { z } from 'zod';

const PaymentSchema = z.object({
  recipient: z.string().min(1, 'Recipient is required'),
  amount: z.coerce
    .number()
    .positive('Amount must be positive')
    .min(1, 'Amount must be at least ₹1'),
  userLocation: z.string().optional().default('Mumbai, India'),
  recipientAccountAge: z.coerce.number().optional().default(Math.floor(Math.random() * 1000)),
});

export type PaymentState = {
  transaction?: Transaction;
  error?: string;
  isFraudulent?: boolean;
  fraudReason?: string;
};

export async function processPayment(
  prevState: PaymentState,
  formData: FormData
): Promise<PaymentState> {
  try {
    const validatedFields = PaymentSchema.safeParse(
      Object.fromEntries(formData.entries())
    );

    if (!validatedFields.success) {
      return {
        error: validatedFields.error.flatten().fieldErrors.amount?.[0] || 'Invalid input.',
      };
    }

    const { amount, recipient, userLocation, recipientAccountAge } = validatedFields.data;

    const fraudInput: FraudDetectionInput = {
      transactionAmount: amount,
      transactionType: 'online',
      userLocation: userLocation,
      recipientAccountAge: recipientAccountAge,
    };

    const fraudResult = await simulateFraudDetection(fraudInput);

    // In a real app, you would save this transaction to Firestore
    const newTransaction: Transaction = {
      id: `txn_${Date.now()}`,
      amount,
      recipient,
      date: new Date(),
      status: fraudResult.isFraudulent ? 'flagged' : 'completed',
      isFraudulent: fraudResult.isFraudulent,
      fraudReason: fraudResult.fraudReason,
    };
    
    console.log("Transaction processed:", newTransaction);
    
    return {
      transaction: newTransaction,
      isFraudulent: fraudResult.isFraudulent,
      fraudReason: fraudResult.fraudReason,
    };
  } catch (e) {
    console.error(e);
    return {
      error: 'An unexpected error occurred. Please try again.',
    };
  }
}
