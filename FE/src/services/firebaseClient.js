import { initializeApp } from '@firebase/app';
import { getAuth } from '@firebase/auth';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const auth = import.meta.env.MODE !== 'demo' && config.apiKey && config.projectId
  ? getAuth(initializeApp(config))
  : null;
export const backendEnabled = Boolean(auth);

export function authErrorMessage(error) {
  const messages = {
    'auth/invalid-credential': 'Check your email and password.',
    'auth/email-already-in-use': 'An account already uses this email. Try signing in.',
    'auth/weak-password': 'Choose a stronger password.',
    'auth/network-request-failed': 'Firebase could not be reached. Try again.',
    'auth/too-many-requests': 'Too many attempts. Wait a little before trying again.',
    'auth/operation-not-allowed': 'This sign-in method is disabled in Firebase.',
    'auth/popup-blocked': 'Allow pop-ups for this site, then try again.',
    'auth/unauthorized-domain': 'Add this website domain to Firebase Authentication’s authorized domains.',
    'auth/account-exists-with-different-credential': 'An account already uses this email. Sign in with your original method.',
  };
  if (error.code?.startsWith('auth/')) return messages[error.code] || 'Firebase could not complete the request.';
  return error.message || 'Something went wrong. Try again.';
}
