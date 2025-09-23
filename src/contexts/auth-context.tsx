'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export type User = {
  uid: string;
  phoneNumber: string;
  name: string;
  avatarUrl: string;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (phone: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // In a real app, you'd check for an existing session here (e.g., from localStorage or a cookie)
    // For this mock, we'll just start as logged out.
    const mockUser = sessionStorage.getItem('upay-user');
    if (mockUser) {
      setUser(JSON.parse(mockUser));
    }
    setLoading(false);
  }, []);

  const login = useCallback(
    (phoneNumber: string) => {
      setLoading(true);
      // Simulate API call and Firebase auth
      setTimeout(() => {
        const mockUser: User = {
          uid: 'mock-uid-123',
          phoneNumber,
          name: 'Demo User',
          avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100',
        };
        setUser(mockUser);
        sessionStorage.setItem('upay-user', JSON.stringify(mockUser));
        setLoading(false);
        router.push('/dashboard');
      }, 1000);
    },
    [router]
  );

  const logout = useCallback(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setUser(null);
      sessionStorage.removeItem('upay-user');
      setLoading(false);
      router.push('/login');
    }, 500);
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
