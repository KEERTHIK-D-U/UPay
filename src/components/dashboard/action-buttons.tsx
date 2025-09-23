'use client';

import { Button } from '@/components/ui/button';
import {
  Send,
  QrCode,
  Contact,
  University,
  Zap,
} from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import PaymentModal from '../shared/payment-modal';

export default function ActionButtons() {
  const { t } = useLanguage();

  const actions = [
    { label: t('sendMoney'), icon: Send, component: <PaymentModal /> },
    { label: "Scan & Pay", icon: QrCode },
    { label: "Pay to Contact", icon: Contact },
    { label: "Bank Balance", icon: University },
    { label: "UPI Lite", icon: Zap },
    { label: t('requestMoney'), icon: Send, props: {className: "rotate-[225deg]"} },
    { label: t('bills'), icon: Send, props: {className: "rotate-[-45deg]"} },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 text-center">
      {actions.map((action, index) =>
        action.component ? (
          <div key={index} className="flex flex-col items-center gap-2">
            {action.component}
          </div>
        ) : (
          <div key={index} className="flex flex-col items-center gap-2">
            <Button
              variant="outline"
              size="lg"
              className="h-16 w-16 rounded-2xl shadow-sm bg-card hover:bg-secondary"
              aria-label={action.label}
              disabled
            >
              <action.icon className="h-8 w-8 text-muted-foreground" {...action.props} />
            </Button>
            <p className="text-xs text-muted-foreground">{action.label}</p>
          </div>
        )
      )}
    </div>
  );
}
