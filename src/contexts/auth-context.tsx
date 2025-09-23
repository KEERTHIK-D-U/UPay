'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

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
  isCompletingSignIn: boolean;
  signUpWithEmailAndPassword: (name: string, email: string, password: string) => Promise<void>;
  loginWithEmailAndPassword: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          setUser(userDoc.data() as User);
        } else {
           // Fallback for when there's a Firebase session but no Firestore user doc
           const newUser: User = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || 'Demo User',
              avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
           };
           setUser(newUser);
           // You might want to create the doc here if it's missing
           await setDoc(userDocRef, newUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);


  const loginWithEmailAndPassword = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      try {
        await signInWithEmailAndPassword(auth, email, password);
        // Auth state change will be handled by the onAuthStateChanged listener
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const signUpWithEmailAndPassword = useCallback(
    async (name: string, email: string, password: string) => {
        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;
            
            const newUser: User = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                name: name,
                avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
            };

            // Save user data to Firestore
            await setDoc(doc(db, "users", firebaseUser.uid), newUser);

            setUser(newUser);
        } finally {
            setLoading(false);
        }
    },
    []
  );

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await signOut(auth);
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
    loginWithEmailAndPassword,
    signUpWithEmailAndPassword,
    logout,
    isCompletingSignIn: false, // Not applicable for password auth
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
