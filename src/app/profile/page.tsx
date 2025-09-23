'use client';

import AppLayout from '@/components/layout/app-layout';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import LanguageSwitcher from '@/components/shared/language-switcher';
import { LogOut, Phone, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout, loading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  if (loading) {
    return <AppLayout><div>Loading...</div></AppLayout>;
  }

  if (!user) {
    router.push('/login');
    return null;
  }
  
  return (
    <AppLayout>
      <div className="container py-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{t('yourProfile')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-primary/50">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <User className="h-6 w-6 text-muted-foreground" />
                  {user.name}
                </h2>
                <p className="text-muted-foreground flex items-center gap-2">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  {user.phoneNumber}
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>{t('language')}</Label>
              <LanguageSwitcher />
            </div>

            <Button variant="destructive" onClick={logout} className="w-full md:w-auto">
              <LogOut className="mr-2 h-4 w-4" />
              {t('logout')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
