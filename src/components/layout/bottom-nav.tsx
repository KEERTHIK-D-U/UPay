'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  History,
  MessageSquareHeart,
  UserCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/use-language';

const navItems = [
  { href: '/dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
  { href: '/transactions', labelKey: 'transactions', icon: History },
  { href: '/community', labelKey: 'community', icon: MessageSquareHeart },
  { href: '/profile', labelKey: 'profile', icon: UserCircle },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="grid h-16 grid-cols-4 items-center justify-items-center">
        {navItems.map(({ href, labelKey, icon: Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 p-2 rounded-md text-muted-foreground transition-colors hover:text-primary',
                isActive && 'text-primary bg-primary/10'
              )}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium">{t(labelKey as any)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
