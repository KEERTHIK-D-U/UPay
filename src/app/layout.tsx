
'use client'

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/auth-context';
import { LanguageProvider } from '@/contexts/language-context';
import { cn } from '@/lib/utils';
import { Inter } from 'next/font/google';

// Since we are using a client component (PixelBlast) at the top level,
// we can't export metadata from this file.
// You can move this to a Head tag inside the component if needed.
// export const metadata: Metadata = {
//   title: 'UPay',
//   description:
//     'Secure and accessible payments for everyone, with built-in fraud protection.',
// };

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>UPay</title>
        <meta name="description" content="Secure and accessible payments for everyone, with built-in fraud protection." />
      </head>
      <body className={cn('font-sans antialiased', inter.variable, 'min-h-screen bg-background')}>
        <AuthProvider>
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
