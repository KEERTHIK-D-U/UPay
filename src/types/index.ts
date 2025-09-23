export type Transaction = {
  id: string;
  amount: number;
  recipient: string;
  date: Date;
  status: 'completed' | 'flagged' | 'pending';
  isFraudulent: boolean;
  fraudReason?: string;
  userId: string;
};
