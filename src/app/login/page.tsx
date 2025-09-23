import { ShieldCheck } from 'lucide-react';
import EmailLoginForm from '@/components/auth/email-login-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <ShieldCheck className="w-16 h-16 text-primary mb-4" />
        <h1 className="text-4xl font-bold font-headline text-primary">UPay</h1>
        <p className="text-muted-foreground mt-2">Secure payments for everyone.</p>
      </div>
       <Card className="w-full max-w-sm border-2 border-primary/10 shadow-lg">
        <CardHeader className="text-center">
            <CardTitle>Welcome to UPay</CardTitle>
            <CardDescription>Enter your email to receive a secure login link.</CardDescription>
        </CardHeader>
        <CardContent>
            <EmailLoginForm />
        </CardContent>
       </Card>
    </main>
  );
}
