'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle2, MoreHorizontal } from 'lucide-react';
import type { Transaction } from '@/types';
import { useLanguage } from '@/hooks/use-language';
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
];

export default function RecentTransactions() {
  const { t } = useLanguage();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // In a real app, you would fetch this from Firestore.
    // For now, we use mock data and add transactions from session storage.
    const storedTxns = JSON.parse(sessionStorage.getItem('upay-transactions') || '[]');
    const allTxns = [...storedTxns, ...mockTransactions].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setTransactions(allTxns.slice(0, 3));
  }, []);

  if (transactions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t('recentTransactions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{t('noTransactions')}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold font-headline">{t('recentTransactions')}</h2>
        <Button asChild variant="link" className="pr-0">
          <Link href="/transactions">{t('viewAll')}</Link>
        </Button>
      </div>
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
                  tx.status === 'completed' ? 'bg-green-100' : 'bg-amber-100'
                )}
              >
                {tx.status === 'completed' ? (
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                ) : (
                  <AlertTriangle className="h-6 w-6 text-amber-600" />
                )}
              </div>
              <div>
                <p className="font-semibold">{tx.recipient}</p>
                <p className="text-sm text-muted-foreground">
                  {tx.date.toLocaleDateString()}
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
                    : 'text-amber-600'
                )}
              >
                {t(tx.status)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
