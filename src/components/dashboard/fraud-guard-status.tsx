'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export default function FraudGuardStatus() {
  const { t } = useLanguage();

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardContent className="p-4 flex items-center gap-4">
        <ShieldCheck className="h-8 w-8 text-primary" />
        <div>
          <p className="font-bold text-primary font-headline">
            {t('fraudGuard')}
          </p>
          <p className="text-sm text-primary/80">{t('statusActive')}</p>
        </div>
      </CardContent>
    </Card>
  );
}
