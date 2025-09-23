import LanguageSwitcher from '@/components/shared/language-switcher';
import { ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">
            UPay
          </span>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
