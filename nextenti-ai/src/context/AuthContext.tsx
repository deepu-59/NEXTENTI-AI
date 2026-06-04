import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  ConfirmationResult
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError } from '../firebase';
import { UserProfile, OperationType } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  setError: (err: string | null) => void;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (email: string, password: string, fullName: string, phoneNumber?: string, photoURL?: string) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  sendOtp: (phoneNumber: string, buttonId: string) => Promise<ConfirmationResult>;
  verifyOtp: (confirmationResult: ConfirmationResult, code: string, fullName: string, phoneNumber: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (fullName: string, phoneNumber?: string, photoURL?: string) => Promise<void>;
  updateFullProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [recaptchaVerifier, setRecaptchaVerifier] = useState<RecaptchaVerifier | null>(null);

  // Initialize Recaptcha helper for phone auth
  const initRecaptcha = (containerId: string) => {
    try {
      if (recaptchaVerifier) {
        recaptchaVerifier.clear();
      }
      const verifier = new RecaptchaVerifier(auth, containerId, {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        },
        'expired-callback': () => {
          setError('reCAPTCHA expired. Please try again.');
        }
      });
      setRecaptchaVerifier(verifier);
      return verifier;
    } catch (err: any) {
      console.error('Recaptcha init failed:', err);
      throw err;
    }
  };

  // Sync / fetch Firestore Profile
  const fetchProfile = async (uid: string) => {
    const docRef = doc(db, 'users', uid);
    
    // Create a timeout promise to prevent connection hangs in sandboxed or walled-off networks
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('NEXTENTI Firestore request timeout (2.5s)')), 2500)
    );

    try {
      const snap = await Promise.race([
        getDoc(docRef),
        timeoutPromise
      ]);
      if (snap.exists()) {
        const data = snap.data();
        setProfile({
          ...data,
          userId: data.userId,
          fullName: data.fullName,
          email: data.email,
          phoneNumber: data.phoneNumber,
          photoURL: data.photoURL,
          // Firestore dates representation checks
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt,
          updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : data.updatedAt
        } as UserProfile);
      } else {
        setProfile(null);
      }
    } catch (err) {
      // In case we don't have permission, offline, or timeout, handle safely
      console.warn('[NEXTENTI AI] Warn/Timeout fetching user profile:', err);
      setProfile(null);
    }
  };

  // Watch Auth State Change
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      setError(null);
      
      if (currentUser) {
        await fetchProfile(currentUser.uid);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      unsubscribe();
      if (recaptchaVerifier) {
        recaptchaVerifier.clear();
      }
    };
  }, []);

  // Google Sign-In
  const signInWithGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const googleUser = credential.user;
      
      // Check if profile exists already
      const docRef = doc(db, 'users', googleUser.uid);
      let snap;
      try {
        snap = await getDoc(docRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${googleUser.uid}`);
      }

      if (!snap.exists()) {
        // First-time signup with Google, create profile
        const newProfile = {
          userId: googleUser.uid,
          fullName: googleUser.displayName || 'Google User',
          email: googleUser.email || '',
          photoURL: googleUser.photoURL || '',
          phoneNumber: googleUser.phoneNumber || '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };

        try {
          await setDoc(docRef, newProfile);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${googleUser.uid}`);
        }
      } else {
        // User already exists, update updatedAt to show session login action
        try {
          await updateDoc(docRef, {
            updatedAt: serverTimestamp()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${googleUser.uid}`);
        }
      }
      
      await fetchProfile(googleUser.uid);
    } catch (err: any) {
      console.error('Google sign in error:', err);
      setError(err.message || 'Failed to sign in with Google');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Email Signup
  const signUpWithEmail = async (
    email: string,
    password: string,
    fullName: string,
    phoneNumber?: string,
    photoURL?: string
  ) => {
    setError(null);
    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const authUser = credential.user;

      const newProfile = {
        userId: authUser.uid,
        fullName: fullName,
        email: email,
        phoneNumber: phoneNumber || '',
        photoURL: photoURL || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      try {
        await setDoc(doc(db, 'users', authUser.uid), newProfile);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${authUser.uid}`);
      }
      
      await fetchProfile(authUser.uid);
    } catch (err: any) {
      console.error('Email registration error:', err);
      setError(err.message || 'Failed to register with email');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Email Login
  const signInWithEmail = async (email: string, password: string) => {
    setError(null);
    setLoading(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      // Let onAuthStateChanged trigger profile fetching
      await fetchProfile(credential.user.uid);
    } catch (err: any) {
      console.error('Email sign in error:', err);
      setError(err.message || 'Invalid email or password');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // OTP Send Mobile verification trigger
  const sendOtp = async (phoneNumber: string, buttonId: string) => {
    setError(null);
    try {
      const verifier = initRecaptcha(buttonId);
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, verifier);
      return confirmationResult;
    } catch (err: any) {
      console.error('Phone sign-in OTP dispatch failed:', err);
      setError(err.message || 'Failed to send verification SMS');
      throw err;
    }
  };

  // OTP Token resolution
  const verifyOtp = async (
    confirmationResult: ConfirmationResult,
    code: string,
    fullName: string,
    phoneNumber: string
  ) => {
    setError(null);
    setLoading(true);
    try {
      const credential = await confirmationResult.confirm(code);
      const otpUser = credential.user;

      const docRef = doc(db, 'users', otpUser.uid);
      let snap;
      try {
        snap = await getDoc(docRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${otpUser.uid}`);
      }

      if (!snap.exists()) {
        const newProfile = {
          userId: otpUser.uid,
          fullName: fullName,
          // Since email is mandatory by schema, use phone credential email formatting or fallback placeholder linked to auth claims
          email: `${otpUser.uid}@nextenti.phone`,
          phoneNumber: phoneNumber,
          photoURL: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };

        try {
          await setDoc(docRef, newProfile);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${otpUser.uid}`);
        }
      } else {
        try {
          await updateDoc(docRef, {
            updatedAt: serverTimestamp()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${otpUser.uid}`);
        }
      }

      await fetchProfile(otpUser.uid);
    } catch (err: any) {
      console.error('SMS verification confirmation failed:', err);
      setError(err.message || 'Invalid SMS verification code.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Reset Password
  const resetPassword = async (email: string) => {
    setError(null);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      console.error('Password reset email dispatch error:', err);
      setError(err.message || 'Could not send reset link. Verify your email is correct.');
      throw err;
    }
  };

  // Update original metadata fields
  const updateUserProfile = async (fullName: string, phoneNumber?: string, photoURL?: string) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    const docRef = doc(db, 'users', user.uid);
    
    try {
      await updateDoc(docRef, {
        fullName,
        phoneNumber: phoneNumber || '',
        photoURL: photoURL || '',
        updatedAt: serverTimestamp()
      });
      await fetchProfile(user.uid);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  // Update complete user profile fields directly in Firestore
  const updateFullProfile = async (updates: Partial<UserProfile>) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    const docRef = doc(db, 'users', user.uid);
    
    try {
      await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
      await fetchProfile(user.uid);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  // Logout
  const logout = async () => {
    setError(null);
    setLoading(true);
    try {
      await signOut(auth);
      setProfile(null);
      setUser(null);
    } catch (err: any) {
      console.error('Logout error:', err);
      setError('An error occurred logging out. Please reload.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        error,
        setError,
        signInWithGoogle,
        signUpWithEmail,
        signInWithEmail,
        sendOtp,
        verifyOtp,
        resetPassword,
        logout,
        updateUserProfile,
        updateFullProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};
