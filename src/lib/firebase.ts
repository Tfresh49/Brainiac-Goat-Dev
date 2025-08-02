
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";


let app: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

// This function ensures that Firebase is only initialized on the client side.
function initializeClientApp() {
    if (getApps().length === 0) {
        const firebaseConfig = {
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
            messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
            appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        };
        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        firestore = getFirestore(app);
    } else {
        app = getApp();
        auth = getAuth(app);
        firestore = getFirestore(app);
    }
}


if (typeof window !== 'undefined') {
  initializeClientApp();
}

function getFirebaseDb() {
    if (!firestore) {
       if (typeof window !== 'undefined') {
            initializeClientApp();
       } else {
            // This is a fallback for server-side rendering, which might be less common for Firestore client access
            // but is good practice to have. Ensure your server environment has the variables.
            const serverApp = getApps().length > 0 ? getApp() : initializeApp({
                apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
                authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
                projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
                storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
                messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
                appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
            });
            firestore = getFirestore(serverApp);
       }
    }
    return firestore;
}

export { app, auth };
export const db = getFirebaseDb;
