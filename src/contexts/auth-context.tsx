'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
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
  isCompletingSignIn: boolean; // Kept for compatibility, but not used in password auth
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
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // In a real app, you'd fetch the user's name from Firestore.
        // For now, we'll retrieve it from session storage or create a mock one.
        const storedUser = sessionStorage.getItem('upay-user');
        if (storedUser) {
          const parsedUser: User = JSON.parse(storedUser);
          // Make sure the session user matches the firebase user
          if (parsedUser.uid === firebaseUser.uid) {
            setUser(parsedUser);
          } else {
             // If not, create a new user object. This happens on new sign-ins.
             const newUser: User = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                name: firebaseUser.displayName || 'Demo User',
                avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
             };
             setUser(newUser);
             sessionStorage.setItem('upay-user', JSON.stringify(newUser));
          }
        } else {
            // Fallback for when there's a Firebase session but no session storage user
             const newUser: User = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                name: firebaseUser.displayName || 'Demo User',
                avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
             };
             setUser(newUser);
             sessionStorage.setItem('upay-user', JSON.stringify(newUser));
        }
      } else {
        setUser(null);
        sessionStorage.removeItem('upay-user');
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
            
            // In a real app, you'd save the name to Firestore here.
            // For now, we store it in a mock user object.
            const newUser: User = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                name: name, // Using the name from the form
                avatarUrl: PlaceHolderImages.find((img) => img.id === 'user-avatar')?.imageUrl || '',
            };

            setUser(newUser);
            sessionStorage.setItem('upay-user', JSON.stringify(newUser));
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
      // setUser(null) and removing from session storage is handled by onAuthStateChanged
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
