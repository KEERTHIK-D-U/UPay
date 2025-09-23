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
import { useToast } from '@/hooks/use-toast';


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
  const { login, verifyOtp } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();

  const phoneForm = useForm<z.infer<typeof PhoneSchema>>({
    resolver: zodResolver(PhoneSchema),
    defaultValues: { phone: '' },
  });

  const otpForm = useForm<z.infer<typeof OTPSchema>>({
    resolver: zodResolver(OTPSchema),
    defaultValues: { otp: '' },
  });

  async function onSendOtp(values: z.infer<typeof PhoneSchema>) {
    setIsSubmitting(true);
    try {
      await login(values.phone);
      setOtpSent(true);
    } catch (error: any) {
      console.error("Failed to send OTP", error);
      toast({
        variant: "destructive",
        title: "Failed to send OTP",
        description: error.message || "Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onVerifyOtp(values: z.infer<typeof OTPSchema>) {
    setIsSubmitting(true);
    try {
      await verifyOtp(values.otp);
      // The auth context will redirect on successful login
    } catch (error: any) {
       console.error("Failed to verify OTP", error);
       toast({
         variant: "destructive",
         title: "Invalid OTP",
         description: "The OTP you entered is incorrect. Please try again.",
       });
       setIsSubmitting(false);
    }
  }

  return (
    <>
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
                <p className="text-sm text-muted-foreground">
                  An OTP has been sent to +91 {phoneForm.getValues("phone")}.
                </p>
                <FormField
                  control={otpForm.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('otpLabel')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('otpPlaceholder')} {...field} autoFocus />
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
      <div id="recaptcha-container" className="my-4"></div>
    </>
  );
}
