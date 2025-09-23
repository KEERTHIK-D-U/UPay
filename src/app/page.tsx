'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, loading, isCompletingSignIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isCompletingSignIn) {
      if (user) {
        router.replace('/dashboard');
      } else {
        router.replace('/login');
      }
    }
  }, [user, loading, isCompletingSignIn, router]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <p className="ml-4 text-muted-foreground">
        {isCompletingSignIn ? 'Finalizing login...' : 'Loading...'}
      </p>
    </div>
  );
}
