'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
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
import { Send, Loader2, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { useSpeech } from '@/hooks/use-speech';
import { processPayment, type PaymentState } from '@/app/dashboard/actions';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import PaymentSuccessAnimation from './payment-success-animation';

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
  const [state, formAction] = useActionState<PaymentState, FormData>(processPayment, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  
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
      window.dispatchEvent(new Event('transactions-updated'));

      if (!state.isFraudulent) {
        speak(`Payment of ${state.transaction.amount} rupees to ${state.transaction.recipient} successful.`);
      } else {
        setIsAlertOpen(true);
        speak(`Warning: This transaction is potentially fraudulent.`);
      }
    }
  }, [state, speak, toast, isDialogOpen]);

  const onDialogClose = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      // Reset state when main dialog closes
      formRef.current?.reset();
      state.transaction = undefined;
      state.error = undefined;
      state.isFraudulent = undefined;
      state.fraudReason = undefined;
      setIsAlertOpen(false);
    }
  }

  const handleAlertAction = () => {
    setIsAlertOpen(false);
    setIsDialogOpen(false); // Close the main dialog as well
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={onDialogClose}>
      <DialogTrigger asChild>
        <div className="flex flex-col items-center gap-2 cursor-pointer">
          <Button
            variant="outline"
            size="lg"
            className="h-16 w-16 rounded-2xl shadow-sm bg-primary text-primary-foreground hover:bg-primary/90"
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
             <PaymentSuccessAnimation />
             <h3 className="text-xl font-bold mt-4">Payment Successful!</h3>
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

       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/20 mb-4">
                  <AlertTriangle className="h-8 w-8 text-destructive" />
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
              <AlertDialogCancel onClick={handleAlertAction}>
                 {t('cancel')}
              </AlertDialogCancel>
              <AlertDialogAction onClick={handleAlertAction} asChild>
                 <Button variant="destructive">{t('proceedAnyway')}</Button>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
       </AlertDialog>
    </Dialog>
  );
}
