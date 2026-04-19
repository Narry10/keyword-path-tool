import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { App } from 'antd';
import { auth, googleProvider } from '../../lib/firebase';
import type { UserProfile } from '../../types/user';
import { AuthContext, type AuthContextValue } from './authContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const { message } = App.useApp();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      setUser(
        firebaseUser
          ? {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName,
              email: firebaseUser.email,
              avatarUrl: firebaseUser.photoURL,
            }
          : null,
      );
      setIsLoading(false);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      loginWithGoogle: async () => {
        try {
          await signInWithPopup(auth, googleProvider);
        } catch (error) {
          message.error(getAuthErrorMessage(error));
        }
      },
      logout: async () => {
        try {
          await signOut(auth);
        } catch (error) {
          message.error(getAuthErrorMessage(error));
        }
      },
    }),
    [isLoading, message, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
function getAuthErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Authentication failed. Please try again.';
}
