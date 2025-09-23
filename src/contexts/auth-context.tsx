'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  onAuthStateChanged,
  type User as FirebaseUser,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type User = {
  uid: string;
  email: string | null;
  name: string;
  avatarUrl: string;
  phoneNumber?: string | null; // Keep for compatibility if needed
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithEmail: (email: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const EMAIL_FOR_SIGN_IN_KEY = 'emailForSignIn';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSignInWithEmailLink = useCallback(async () => {
    const emailLink = window.location.href;
    if (isSignInWithEmailLink(auth, emailLink)) {
      let email = window.localStorage.getItem(EMAIL_FOR_SIGN_IN_KEY);
      if (!email) {
        // User opened the link on a different device. To prevent session fixation
        // attacks, ask the user to provide the email again.
        // For simplicity, we'll prompt here, but a dedicated UI is better.
        email = window.prompt('Please provide your email for confirmation');
      }
      if (email) {
        try {
          await signInWithEmailLink(auth, email, emailLink);
          window.localStorage.removeItem(EMAIL_FOR_SIGN_IN_KEY);
          // onAuthStateChanged will handle user state update and redirect
        } catch (error) {
          console.error('Failed to sign in with email link', error);
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    } else {
       setLoading(false);
    }
  }, []);

  useEffect(() => {
    handleSignInWithEmailLink();
  }, [searchParams, handleSignInWithEmailLink]);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const appUser: User = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName || 'Demo User',
          avatarUrl: firebaseUser.photoURL || PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
        };
        setUser(appUser);
        sessionStorage.setItem('upay-user', JSON.stringify(appUser));
        if (window.location.pathname === '/login') {
            router.replace('/dashboard');
        }
      } else {
        setUser(null);
        sessionStorage.removeItem('upay-user');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const loginWithEmail = useCallback(async (email: string) => {
    setLoading(true);
    try {
      const actionCodeSettings = {
        url: `${window.location.origin}/login`, // URL to redirect back to
        handleCodeInApp: true,
      };
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      window.localStorage.setItem(EMAIL_FOR_SIGN_IN_KEY, email);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await auth.signOut();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setLoading(false);
    }
  }, [router]);

  // The provider value is simplified, removing phone-specific methods
  const value: AuthContextType = { user, loading, loginWithEmail, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
