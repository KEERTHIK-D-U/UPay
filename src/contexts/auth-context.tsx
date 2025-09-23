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
  signInAnonymously,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { sendOtp } from '@/ai/flows/send-otp-flow';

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
  sendEmailOtp: (email: string) => Promise<void>;
  loginWithEmailAndOtp: (email: string, otp: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const OTP_KEY = 'upay-otp';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // This is a simplified auth state persistence.
    // In a real app, you might use onAuthStateChanged with a custom token
    // persisted in localStorage to maintain session across reloads.
    const storedUser = sessionStorage.getItem('upay-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const sendEmailOtp = useCallback(async (email: string) => {
    setLoading(true);
    try {
      const { otp } = await sendOtp({ email });
      sessionStorage.setItem(OTP_KEY, otp); // Store OTP in session for verification
    } finally {
      setLoading(false);
    }
  }, []);

  const loginWithEmailAndOtp = useCallback(
    async (email: string, otp: string) => {
      setLoading(true);
      try {
        const storedOtp = sessionStorage.getItem(OTP_KEY);
        if (otp === storedOtp) {
          // OTP is correct. Simulate a login by creating a mock user object.
          // In a real app, you would sign in with Firebase (e.g., using a custom token).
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
          sessionStorage.removeItem(OTP_KEY);
          router.replace('/dashboard');
        } else {
          throw new Error('Invalid OTP. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await auth.signOut(); // Still useful to clear any underlying Firebase session
      setUser(null);
      sessionStorage.removeItem('upay-user');
      sessionStorage.removeItem(OTP_KEY);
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
    sendEmailOtp,
    loginWithEmailAndOtp,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
