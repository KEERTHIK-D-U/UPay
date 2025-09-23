import AppLayout from '@/components/layout/app-layout';
import TransactionList from '@/components/transactions/transaction-list';

export default function TransactionsPage() {
  return (
    <AppLayout>
      <div className="container py-6">
        <TransactionList />
      </div>
    </AppLayout>
  );
}
