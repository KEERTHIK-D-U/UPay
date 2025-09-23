'use client';

import { useActionState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useLanguage } from '@/hooks/use-language';
import { generateScenario, type ChatbotState } from '@/app/community/actions';
import { Loader2, MessageCircleWarning, ShieldQuestion, AlertTriangle } from 'lucide-react';
import { useEffect, useRef } from 'react';

const fraudTypes = [
  { value: 'phishing', labelKey: 'phishing' },
  { value: 'vishing', labelKey: 'vishing' },
  { value: 'smishing', labelKey: 'smishing' },
  { value: 'romance scam', labelKey: 'romance' },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {t('startSimulation')}
    </Button>
  );
}

export default function AwarenessChatbot() {
  const { t } = useLanguage();
  const [state, formAction] = useActionState<ChatbotState, FormData>(generateScenario, {});
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.result) {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.timestamp]); // Use timestamp to detect new results

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <ShieldQuestion className="h-7 w-7 text-primary" />
            {t('communityTitle')}
          </CardTitle>
          <CardDescription>{t('communityDescription')}</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent>
            <Select name="fraudType" required defaultValue="phishing">
              <SelectTrigger>
                <SelectValue placeholder={t('fraudType')} />
              </SelectTrigger>
              <SelectContent>
                {fraudTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {t(type.labelKey as any)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.result && (
        <div ref={resultsRef} className="space-y-6 animate-in fade-in-50 duration-500">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{t('yourScenario')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-destructive flex items-center justify-center text-destructive-foreground">
                  <MessageCircleWarning className="h-6 w-6" />
                </div>
                <div className="p-4 rounded-lg bg-muted flex-1">
                  <p className="font-bold text-destructive">Scammer</p>
                  <p className="text-foreground/90">{state.result.scenario}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Alert variant="destructive" className="border-accent bg-accent/10 text-accent-foreground border-dashed">
             <AlertTriangle className="h-4 w-4 !text-accent" />
            <AlertTitle className="!text-accent font-bold">{t('redFlags')}</AlertTitle>
            <AlertDescription>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                {state.result.redFlags.map((flag, index) => (
                  <li key={index}>{flag}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        </div>
      )}
    </div>
  );
}
