import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import type { CreatorProfile } from '../types/film';

interface AuthContextValue {
  user: User | null;
  creatorProfile: CreatorProfile | null;
  authReady: boolean;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function formatAuthError(err: unknown): string | null {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  if (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request'
  ) {
    return 'Sign-in was cancelled before finishing. Click Continue with Google to try again.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network error during sign-in. Check your connection and try again.';
  }
  if (code === 'auth/unauthorized-domain') {
    return 'This domain is not yet authorized for Google sign-in.';
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return 'Unable to complete Google sign-in.';
}

async function ensureStudioProfile(user: User) {
  if (!user.emailVerified) return;
  const path = `studios/${user.uid}`;
  const ref = doc(db, 'studios', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      const displayName =
        user.displayName || user.email?.split('@')[0] || 'Creator';
      await setDoc(ref, {
        ownerId: user.uid,
        studioName: `${displayName} Studio`.slice(0, 120),
        displayName: displayName.slice(0, 120),
        email: (user.email || '').slice(0, 200),
        photoUrl: (user.photoURL || '').slice(0, 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void ensureStudioProfile(nextUser).catch((err) => {
          console.error('Studio profile sync failed:', err);
        });
      }
    });
    return unsub;
  }, []);

  const creatorProfile = useMemo<CreatorProfile | null>(() => {
    if (!user) return null;
    const name = user.displayName || user.email?.split('@')[0] || 'Creator';
    return {
      uid: user.uid,
      name,
      email: user.email || '',
      avatarUrl: user.photoURL || '',
      provider: 'google',
    };
  }, [user]);

  const signInWithGoogle = async (): Promise<boolean> => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      if (credential.user) {
        setUser(credential.user);
        void ensureStudioProfile(credential.user).catch((err) => {
          console.error('Studio profile sync failed:', err);
        });
        return true;
      }
      return false;
    } catch (err) {
      const friendly = formatAuthError(err);
      if (friendly) setAuthError(friendly);
      return false;
    } finally {
      setSigningIn(false);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-out failed.');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        creatorProfile,
        authReady,
        signingIn,
        authError,
        signInWithGoogle,
        signOutUser,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
