import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY || "AIzaSyC9NPl9DpjCE4sjSjmQ1FhCR3Wzha39-Oo",
  authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN || "build-your-personal-webpage.firebaseapp.com",
  projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID || "build-your-personal-webpage",
  storageBucket: import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET || "build-your-personal-webpage.firebasestorage.app",
  messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "835535854975",
  appId: import.meta.env.PUBLIC_FIREBASE_APP_ID || "1:835535854975:web:b05493a4419e53dfda0e4a",
  measurementId: import.meta.env.PUBLIC_FIREBASE_MEASUREMENT_ID || "G-HSLEN15ZLP"
};

// Initialize Firebase (singleton pattern safe for SSR/Client)
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Analytics conditionally only in browser environment
export let analytics: any = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}
