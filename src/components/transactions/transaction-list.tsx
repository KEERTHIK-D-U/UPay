'use client';

import { useLanguage } from '@/hooks/use-language';
import type { Transaction } from '@/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, Timestamp, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';

export default function TransactionList() {
  const { t } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    if (!user) {
        setLoading(false);
        return;
    };
    setLoading(true);
    try {
      const q = query(
        collection(db, 'transactions'),
        where('userId', '==', user.uid),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const fetchedTxns: Transaction[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedTxns.push({
          id: doc.id,
          ...data,
          date: (data.date as Timestamp).toDate(),
        } as Transaction);
      });
      setTransactions(fetchedTxns);
    } catch (error) {
      console.error("Error fetching transactions: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
        fetchTransactions();
    }
    
    const handleStorageUpdate = () => {
        fetchTransactions();
    }

    window.addEventListener('transactions-updated', handleStorageUpdate);

    return () => {
        window.removeEventListener('transactions-updated', handleStorageUpdate);
    }
  }, [user, authLoading]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          {t('transactions')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {authLoading || loading ? (
             <div className="flex items-center justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
             </div>
        ) : transactions.length > 0 ? (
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
                        ? 'bg-green-500/10'
                        : 'bg-amber-500/10'
                    )}
                  >
                    {tx.status === 'completed' ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-6 w-6 text-amber-500" />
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
                        ? 'text-green-500'
                        : 'text-amber-500'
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
