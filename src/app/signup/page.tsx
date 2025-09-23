import { ShieldCheck } from 'lucide-react';
import SignupForm from '@/components/auth/signup-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <ShieldCheck className="w-16 h-16 text-primary mb-4" />
        <h1 className="text-4xl font-bold font-headline text-primary">UPay</h1>
        <p className="text-muted-foreground mt-2">Secure payments for everyone.</p>
      </div>
       <Card className="w-full max-w-sm border-2 border-primary/10 shadow-lg">
        <CardHeader className="text-center">
            <CardTitle>Let’s Begin</CardTitle>
            <CardDescription>Create your UPay account to get started.</CardDescription>
        </CardHeader>
        <CardContent>
            <SignupForm />
        </CardContent>
        <div className="text-center pb-6 text-sm text-muted-foreground">
            Already have an account? <Link href="/login" className="text-primary hover:underline">Log in</Link>
        </div>
       </Card>
    </main>
  );
}
