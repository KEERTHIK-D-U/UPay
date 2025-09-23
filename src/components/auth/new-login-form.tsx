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
import { Loader2, MailCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const EmailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export default function NewLoginForm() {
  const [emailSent, setEmailSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loginWithEmail } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof EmailSchema>>({
    resolver: zodResolver(EmailSchema),
    defaultValues: { email: '' },
  });

  async function onSendLink(values: z.infer<typeof EmailSchema>) {
    setIsSubmitting(true);
    try {
      await loginWithEmail(values.email);
      setEmailSent(true);
    } catch (error: any) {
      console.error('Failed to send login link', error);
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'Please ensure you have authorized the app domain in your Firebase project settings.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-sm border-2 border-primary/10 shadow-lg">
      {!emailSent ? (
        <>
          <CardHeader className="text-center">
            <CardTitle>{t('loginTitle')}</CardTitle>
            <CardDescription>{t('loginSubtitle')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSendLink)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="sr-only">{t('emailLabel')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('emailPlaceholder')} {...field} type="email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {t('sendLoginLink')}
                </Button>
              </form>
            </Form>
          </CardContent>
        </>
      ) : (
        <CardContent className="pt-6">
          <div className="text-center flex flex-col items-center justify-center p-4">
              <MailCheck className="h-16 w-16 text-green-500 mb-4" />
              <h3 className="text-lg font-bold">Check your email</h3>
              <p className="text-sm text-muted-foreground mt-2">
                A secure sign-in link has been sent to your email address. Click it to log in.
              </p>
            </div>
        </CardContent>
      )}
    </Card>
  );
}
