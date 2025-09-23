'use client';

import { useEffect, useRef, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Send, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { useSpeech } from '@/hooks/use-speech';
import { processPayment, type PaymentState } from '@/app/dashboard/actions';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {t('confirmPayment')}
    </Button>
  );
}

export default function PaymentModal() {
  const { t } = useLanguage();
  const { speak } = useSpeech();
  const { toast } = useToast();
  const { user } = useAuth();
  const [state, formAction] = useFormState<PaymentState, FormData>(processPayment, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  useEffect(() => {
    if (!isDialogOpen) return;

    if (state.error) {
      toast({
        variant: "destructive",
        title: "Payment Failed",
        description: state.error,
      });
      speak(state.error);
    }
    if (state.transaction) {
      // In this setup, we don't need to manually update sessionStorage
      // as the transaction lists will re-fetch from Firestore.
      // We do need to notify other components that a change has been made.
      window.dispatchEvent(new Event('transactions-updated'));

      if (!state.isFraudulent) {
        speak(`Payment of ${state.transaction.amount} rupees to ${state.transaction.recipient} successful.`);
      } else {
        speak(`Warning: This transaction is potentially fraudulent.`);
      }
    }
  }, [state, speak, toast, isDialogOpen]);

  const onDialogClose = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open && (state.transaction || state.error)) {
      formRef.current?.reset();
      state.transaction = undefined;
      state.error = undefined;
      state.isFraudulent = undefined;
      state.fraudReason = undefined;
    }
  }

  const handleAlertClose = () => {
     if (state.transaction || state.error) {
      formRef.current?.reset();
      state.transaction = undefined;
      state.error = undefined;
      state.isFraudulent = undefined;
      state.fraudReason = undefined;
    }
    setIsDialogOpen(false);
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={onDialogClose}>
      <DialogTrigger asChild>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Button
            variant="outline"
            size="lg"
            className="h-16 w-16 rounded-2xl shadow-sm bg-primary/10 text-primary border-primary/20"
            aria-label={t('sendMoney')}
          >
            <Send className="h-8 w-8" />
          </Button>
          <p className="text-xs text-muted-foreground">{t('sendMoney')}</p>
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('paymentTitle')}</DialogTitle>
        </DialogHeader>

        {state.transaction && !state.isFraudulent ? (
          <div className="flex flex-col items-center justify-center p-8 text-center">
             <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
             <h3 className="text-xl font-bold">Payment Successful!</h3>
             <p className="text-muted-foreground">
                ₹{state.transaction.amount.toFixed(2)} sent to {state.transaction.recipient}.
             </p>
             <DialogClose asChild>
                <Button className="mt-6">Done</Button>
             </DialogClose>
          </div>
        ) : (
          <form action={formAction} ref={formRef} className="space-y-4">
            <input type="hidden" name="userId" value={user?.uid} />
            <div className="space-y-2">
              <Label htmlFor="recipient">{t('recipientLabel')}</Label>
              <Input
                id="recipient"
                name="recipient"
                placeholder={t('recipientPlaceholder')}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">{t('amountLabel')}</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                placeholder={t('amountPlaceholder')}
                required
              />
            </div>
            <DialogFooter>
              <SubmitButton />
            </DialogFooter>
          </form>
        )}
      </DialogContent>
      {state.isFraudulent && (
         <AlertDialog open={state.isFraudulent} onOpenChange={() => handleAlertClose()}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 mb-4">
                    <AlertTriangle className="h-8 w-8 text-accent" />
                </div>
                <AlertDialogTitle className="text-center text-xl">{t('fraudWarningTitle')}</AlertDialogTitle>
                <AlertDialogDescription className="text-center">
                    {t('fraudWarningDescription')}
                    <div className="mt-4 p-3 bg-muted rounded-md text-left">
                       <p className="font-bold text-foreground">{t('fraudReason')}:</p>
                       <p>{state.fraudReason}</p>
                    </div>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="sm:justify-center flex-col-reverse sm:flex-col-reverse">
                <AlertDialogCancel asChild>
                   <Button variant="outline" onClick={handleAlertClose}>{t('cancel')}</Button>
                </AlertDialogCancel>
                <AlertDialogAction asChild>
                   <Button variant="destructive" onClick={handleAlertClose}>{t('proceedAnyway')}</Button>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
         </AlertDialog>
      )}
    </Dialog>
  );
}
