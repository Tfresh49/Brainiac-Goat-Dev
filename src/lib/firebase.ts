
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};


// Singleton pattern to ensure single instance of Firebase services
const getFirebaseApp = (): FirebaseApp => {
    if (getApps().length > 0) {
        return getApp();
    }
    return initializeApp(firebaseConfig);
};

const getFirebaseAuth = (): Auth => {
    return getAuth(getFirebaseApp());
};

const getFirebaseDb = (): Firestore => {
    return getFirestore(getFirebaseApp());
};

// Export singleton instances
export const app = getFirebaseApp();
export const auth = getFirebaseAuth();
export const db = getFirebaseDb; // Export as a function to be called where needed
