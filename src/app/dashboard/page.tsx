import { redirect } from 'next/navigation';
import AppLayout from '@/components/layout/app-layout';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import FraudGuardStatus from '@/components/dashboard/fraud-guard-status';
import ActionButtons from '@/components/dashboard/action-buttons';
import RecentTransactions from '@/components/dashboard/recent-transactions';
import { Separator } from '@/components/ui/separator';

// This is a server component, but we need auth state.
// In a real app with server-side auth helpers, you'd get the session here.
// For this example, we'll assume a pattern where a higher-level component handles auth checks,
// but for a direct page load, we simulate a check.
// The root page.tsx already handles redirection, so this is an additional safeguard.
export default function DashboardPage() {
  // Let's create a mock user for server-side rendering
  const user = {
    name: 'Demo User',
    avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl,
  };

  if (!user) {
    redirect('/login');
  }

  return (
    <AppLayout>
      <div className="container py-6 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground">Welcome back,</p>
            <h1 className="text-2xl font-bold font-headline">{user.name}</h1>
          </div>
          <Avatar className="h-16 w-16 border-2 border-primary/50">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </div>

        <FraudGuardStatus />
        
        <ActionButtons />

        <Separator />

        <RecentTransactions />
      </div>
    </AppLayout>
  );
}
