import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { App } from 'antd';
import { auth, googleProvider } from '../../lib/firebase';
import { identifyAnalyticsUser, trackEvent } from '../../lib/analytics';
import type { UserProfile } from '../../types/user';
import { AuthContext, type AuthContextValue } from './authContext';

export function AuthProvider({ children }: { children: ReactNode }) {
  const { message } = App.useApp();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      const nextUser =
        firebaseUser
          ? {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName,
              email: firebaseUser.email,
              avatarUrl: firebaseUser.photoURL,
            }
          : null;

      setUser(nextUser);
      identifyAnalyticsUser(nextUser);
      setIsLoading(false);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      loginWithGoogle: async () => {
        trackEvent('auth_google_login_click');
        try {
          await signInWithPopup(auth, googleProvider);
          trackEvent('auth_google_login_success');
        } catch (error) {
          trackEvent('auth_google_login_failed');
          message.error(getAuthErrorMessage(error));
        }
      },
      logout: async () => {
        trackEvent('auth_logout_click', { signed_in: Boolean(user) });
        try {
          await signOut(auth);
          trackEvent('auth_logout_success');
        } catch (error) {
          trackEvent('auth_logout_failed');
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
