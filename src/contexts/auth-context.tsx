'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
  onAuthStateChanged,
  type User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type User = {
  uid: string;
  phoneNumber: string | null;
  name: string;
  avatarUrl: string;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (phone: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

let confirmationResult: ConfirmationResult | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const mockUser: User = {
          uid: firebaseUser.uid,
          phoneNumber: firebaseUser.phoneNumber,
          name: 'Demo User',
          avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
        };
        setUser(mockUser);
        sessionStorage.setItem('upay-user', JSON.stringify(mockUser));
      } else {
        setUser(null);
        sessionStorage.removeItem('upay-user');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);


  const login = useCallback(
    async (phoneNumber: string) => {
      setLoading(true);
      try {
        const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        });
        const formattedPhoneNumber = `+91${phoneNumber}`;
        confirmationResult = await signInWithPhoneNumber(
          auth,
          formattedPhoneNumber,
          recaptchaVerifier
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const verifyOtp = useCallback(
    async (otp: string) => {
      if (!confirmationResult) {
        throw new Error('Please send OTP first.');
      }
      setLoading(true);
      try {
        await confirmationResult.confirm(otp);
        // onAuthStateChanged will handle the rest
        router.push('/dashboard');
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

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

  return (
    <AuthContext.Provider value={{ user, loading, login, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
