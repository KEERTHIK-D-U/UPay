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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Loader2 } from 'lucide-react';

const OTPSchema = z.object({
  otp: z.string().min(6, 'OTP must be 6 digits').max(6, 'OTP must be 6 digits'),
});

const PhoneSchema = z.object({
  phone: z
    .string()
    .min(10, 'Please enter a valid 10-digit number')
    .max(10, 'Please enter a valid 10-digit number')
    .regex(/^[0-9]{10}$/, 'Must be a valid 10-digit number'),
});

export default function PhoneLoginForm() {
  const [otpSent, setOtpSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();

  const phoneForm = useForm<z.infer<typeof PhoneSchema>>({
    resolver: zodResolver(PhoneSchema),
    defaultValues: { phone: '' },
  });

  const otpForm = useForm<z.infer<typeof OTPSchema>>({
    resolver: zodResolver(OTPSchema),
    defaultValues: { otp: '' },
  });

  function onSendOtp(values: z.infer<typeof PhoneSchema>) {
    setIsSubmitting(true);
    // In a real app, this would trigger Firebase to send an OTP
    console.log('Sending OTP to', values.phone);
    setTimeout(() => {
      setOtpSent(true);
      setIsSubmitting(false);
    }, 1000);
  }

  function onVerifyOtp(values: z.infer<typeof OTPSchema>) {
    // In a real app, this would verify the OTP with Firebase
    // and then call the login function with the user credential
    setIsSubmitting(true);
    console.log('Verifying OTP', values.otp);
    login(phoneForm.getValues('phone'));
    // No need to set isSubmitting to false as the page will redirect
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{t('loginTitle')}</CardTitle>
        <CardDescription>{t('loginSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        {!otpSent ? (
          <Form {...phoneForm}>
            <form onSubmit={phoneForm.handleSubmit(onSendOtp)} className="space-y-6">
              <FormField
                control={phoneForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('phoneLabel')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('phonePlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('sendOtp')}
              </Button>
            </form>
          </Form>
        ) : (
          <Form {...otpForm}>
            <form onSubmit={otpForm.handleSubmit(onVerifyOtp)} className="space-y-6">
              <FormField
                control={otpForm.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('otpLabel')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('otpPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('login')}
              </Button>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
