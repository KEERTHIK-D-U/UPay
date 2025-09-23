'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Loader2, MailCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  otp: z.string().length(4, 'OTP must be 4 digits'),
});

type LoginSchemaType = z.infer<typeof LoginSchema>;

export default function NewLoginForm() {
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const { loginWithEmailAndOtp, sendEmailOtp } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: '', otp: '' },
  });

  const email = form.watch('email');

  async function handleSendCode() {
    const emailIsValid = await form.trigger('email');
    if (!emailIsValid) return;

    setIsSendingCode(true);
    try {
      await sendEmailOtp(email);
      setIsCodeSent(true);
      toast({
        title: 'OTP Sent',
        description: 'Check your email for the 4-digit code.',
      });
    } catch (error) {
      console.error('Failed to send OTP', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not send OTP. Please try again.',
      });
    } finally {
      setIsSendingCode(false);
    }
  }

  async function onSubmit(values: LoginSchemaType) {
    setIsSubmitting(true);
    try {
      // In a real app, you'd verify the OTP on the backend.
      // Here, we'll simulate it.
      await loginWithEmailAndOtp(values.email, values.otp);
    } catch (error: any) {
      console.error('Login failed', error);
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-sm border-2 border-primary/10 shadow-lg">
      <CardHeader className="text-center">
        <CardTitle>{t('loginTitle')}</CardTitle>
        <CardDescription>{t('loginSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('emailLabel')}</FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input
                        placeholder={t('emailPlaceholder')}
                        {...field}
                        type="email"
                        disabled={isCodeSent}
                      />
                    </FormControl>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleSendCode}
                      disabled={isSendingCode || isCodeSent || !email}
                    >
                      {isSendingCode ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : isCodeSent ? (
                        <MailCheck className="h-4 w-4" />
                      ) : (
                        'Send Code'
                      )}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {isCodeSent && (
              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem className="animate-in fade-in-50 duration-500">
                    <FormLabel>Verification Code</FormLabel>
                    <FormControl>
                      <InputOTP maxLength={4} {...field}>
                        <InputOTPGroup className="w-full justify-between">
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                        </InputOTPGroup>
                      </InputOTP>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || !isCodeSent}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('loginTitle')}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
