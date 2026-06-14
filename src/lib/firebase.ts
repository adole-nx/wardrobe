/**
 * Firebase initialization for wardrobe.
 * Project: wardrobe-new-sabbath (Spark/free plan — Auth + Firestore only).
 * Written fresh; nothing shared with other projects.
 *
 * Config comes from EXPO_PUBLIC_* env vars (safe to ship in the client —
 * Firebase web config is public by design and protected by Firestore rules).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  // @ts-expect-error — getReactNativePersistence is shipped but missing from
  // some firebase-js-sdk type bundles; it exists at runtime in firebase/auth.
  getReactNativePersistence,
  type Auth,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Web uses the default (IndexedDB/local) persistence; native needs AsyncStorage
// wired in explicitly so sessions survive app restarts.
let auth: Auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // initializeAuth throws if already initialized (e.g. Fast Refresh).
    auth = getAuth(app);
  }
}

export { auth };
export const db = getFirestore(app);
