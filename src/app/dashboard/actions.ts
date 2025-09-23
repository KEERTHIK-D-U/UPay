'use server';

import {
  simulateFraudDetection,
  type FraudDetectionInput,
} from '@/ai/flows/fraud-detection-simulation';
import { db } from '@/lib/firebase';
import type { Transaction } from '@/types';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { z } from 'zod';

const PaymentSchema = z.object({
  recipient: z.string().min(1, 'Recipient is required'),
  amount: z.coerce
    .number()
    .positive('Amount must be positive')
    .min(1, 'Amount must be at least ₹1'),
  userLocation: z.string().optional().default('Mumbai, India'),
  recipientAccountAge: z.coerce.number().optional().default(Math.floor(Math.random() * 1000)),
  userId: z.string().min(1, 'User ID is required'),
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

    const { amount, recipient, userLocation, recipientAccountAge, userId } = validatedFields.data;

    const fraudInput: FraudDetectionInput = {
      transactionAmount: amount,
      transactionType: 'online',
      userLocation: userLocation,
      recipientAccountAge: recipientAccountAge,
    };

    const fraudResult = await simulateFraudDetection(fraudInput);

    const newTransaction: Omit<Transaction, 'id' | 'date'> = {
      amount,
      recipient,
      status: fraudResult.isFraudulent ? 'flagged' : 'completed',
      isFraudulent: fraudResult.isFraudulent,
      fraudReason: fraudResult.fraudReason,
      userId: userId,
    };

    if (!fraudResult.isFraudulent) {
      const docRef = await addDoc(collection(db, 'transactions'), {
        ...newTransaction,
        date: serverTimestamp(),
      });
      
      const transactionForState: Transaction = {
          ...newTransaction,
          id: docRef.id,
          date: new Date(),
      }
       return {
        transaction: transactionForState,
        isFraudulent: fraudResult.isFraudulent,
        fraudReason: fraudResult.fraudReason,
      };
    }
    
    // For fraudulent transactions, we just return the state without saving to DB
    // Or we could save it with a 'pending_review' status
    const transactionForState: Transaction = {
        ...newTransaction,
        id: `txn_${Date.now()}`,
        date: new Date(),
    }
    
    return {
      transaction: transactionForState,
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
