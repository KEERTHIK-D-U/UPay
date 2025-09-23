'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { 
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailLink 
} from 'firebase/auth';

export type User = {
  uid: string;
  email: string | null;
  name: string;
  avatarUrl: string;
  phoneNumber?: string | null;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithEmail: (email: string) => Promise<void>;
  logout: () => void;
  isCompletingSignIn: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const EMAIL_FOR_SIGN_IN_KEY = 'upay-email-for-signin';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCompletingSignIn, setIsCompletingSignIn] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const completeSignIn = async () => {
      if (isSignInWithEmailLink(auth, window.location.href)) {
        let email = window.localStorage.getItem(EMAIL_FOR_SIGN_IN_KEY);
        if (!email) {
          // This can happen if the user opens the link on a different device.
          // You could prompt the user for their email here.
          // For simplicity, we'll just show an error.
          console.error("No email found for sign-in link.");
          setLoading(false);
          setIsCompletingSignIn(false);
          return;
        }

        try {
          await signInWithEmailLink(auth, email, window.location.href);
          window.localStorage.removeItem(EMAIL_FOR_SIGN_IN_KEY);

          const mockUser: User = {
            uid: `mock_${Date.now()}`,
            email: email,
            name: 'Demo User',
            avatarUrl:
              PlaceHolderImages.find((img) => img.id === 'user-avatar')
                ?.imageUrl || '',
          };

          setUser(mockUser);
          sessionStorage.setItem('upay-user', JSON.stringify(mockUser));
          router.replace('/dashboard');

        } catch (error) {
          console.error('Error signing in with email link', error);
        }
      } else {
         const storedUser = sessionStorage.getItem('upay-user');
         if (storedUser) {
           setUser(JSON.parse(storedUser));
         }
      }
      setLoading(false);
      setIsCompletingSignIn(false);
    };

    completeSignIn();
  }, [router, searchParams]);


  const loginWithEmail = useCallback(
    async (email: string) => {
      setLoading(true);
      try {
        const actionCodeSettings = {
          url: window.location.origin + '/login',
          handleCodeInApp: true,
        };
        await sendSignInLinkToEmail(auth, email, actionCodeSettings);
        window.localStorage.setItem(EMAIL_FOR_SIGN_IN_KEY, email);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await auth.signOut();
      setUser(null);
      sessionStorage.removeItem('upay-user');
      window.localStorage.removeItem(EMAIL_FOR_SIGN_IN_KEY);
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const value: AuthContextType = {
    user,
    loading,
    loginWithEmail,
    logout,
    isCompletingSignIn,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
