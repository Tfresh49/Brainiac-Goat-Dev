
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
};

let app: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

function initializeClientApp() {
    if (getApps().length === 0) {
        app = initializeApp(firebaseConfig);
    } else {
        app = getApp();
    }
    auth = getAuth(app);
    firestore = getFirestore(app);
}

// Ensure initialization happens only on the client side.
if (typeof window !== 'undefined') {
    initializeClientApp();
}

// Getter function for the database instance
function getFirebaseDb() {
    // This function can be called from components, and it will return the initialized firestore instance.
    // If it hasn't been initialized yet (e.g., in a server environment where this file might be imported),
    // we ensure it gets initialized. This is a safeguard.
    if (!firestore) {
       initializeClientApp();
    }
    return firestore;
}

export { app, auth };
export const db = getFirebaseDb;
