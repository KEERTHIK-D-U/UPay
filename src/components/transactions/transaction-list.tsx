'use client';

import { useLanguage } from '@/hooks/use-language';
import type { Transaction } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const mockTransactions: Transaction[] = [
  {
    id: 'txn_1',
    amount: 500,
    recipient: 'Grocery Store',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    status: 'completed',
    isFraudulent: false,
  },
  {
    id: 'txn_2',
    amount: 2500,
    recipient: 'Unknown Link',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    status: 'flagged',
    isFraudulent: true,
    fraudReason: 'Transaction matches patterns of known phishing scams.',
  },
  {
    id: 'txn_3',
    amount: 150,
    recipient: 'Coffee Shop',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    status: 'completed',
    isFraudulent: false,
  },
    {
    id: 'txn_4',
    amount: 320,
    recipient: 'Electricity Bill',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    status: 'completed',
    isFraudulent: false,
  },
  {
    id: 'txn_5',
    amount: 8000,
    recipient: 'Urgent Request',
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    status: 'flagged',
    isFraudulent: true,
    fraudReason: 'Unusual high-value transaction to a new recipient.',
  },
];

export default function TransactionList() {
  const { t } = useLanguage();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const storedTxns = JSON.parse(sessionStorage.getItem('upay-transactions') || '[]').map((tx:any) => ({...tx, date: new Date(tx.date)}));
    const allTxns = [...storedTxns, ...mockTransactions].sort((a,b) => b.date.getTime() - a.date.getTime());
    setTransactions(allTxns);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          {t('transactions')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {transactions.length > 0 ? (
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      'p-2 rounded-full',
                      tx.status === 'completed'
                        ? 'bg-green-100'
                        : 'bg-accent/20'
                    )}
                  >
                    {tx.status === 'completed' ? (
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-6 w-6 text-accent" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{tx.recipient}</p>
                    <p className="text-sm text-muted-foreground">
                      {tx.date.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={cn(
                      'font-bold',
                      tx.status === 'flagged' && 'text-destructive'
                    )}
                  >
                    - ₹{tx.amount.toFixed(2)}
                  </p>
                  <p
                    className={cn(
                      'text-sm capitalize',
                      tx.status === 'completed'
                        ? 'text-green-600'
                        : 'text-accent'
                    )}
                  >
                    {t(tx.status)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">{t('noTransactions')}</p>
        )}
      </CardContent>
    </Card>
  );
}
