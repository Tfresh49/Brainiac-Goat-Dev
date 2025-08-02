
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC6DubpvMUuY4ruPq9hXCAsyEhSGhf51Io",
  authDomain: "brainiac-goat-dev.firebaseapp.com",
  projectId: "brainiac-goat-dev",
  storageBucket: "brainiac-goat-dev.appspot.com",
  messagingSenderId: "41266441671",
  appId: "1:41266441671:web:4c173e7545070f51e63de2"
};

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

if (typeof window !== "undefined" && !getApps().length) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} else if (getApps().length) {
    app = getApp();
    auth = getAuth(app);
    db = getFirestore(app);
} else {
    // To satisfy typescript on the server, we can provide dummy values or handle it differently.
    // For now, we assume this will primarily be used on the client in this app.
    // A more complex setup would be needed for server-side firebase admin SDK usage.
}

// Export a getter function for db to ensure it's initialized
const getDb = () => {
    if (!db) {
        // This will re-run initialization if db is not set.
        if (!getApps().length) {
            app = initializeApp(firebaseConfig);
        } else {
            app = getApp();
        }
        db = getFirestore(app);
    }
    return db;
};


export { app, getDb as db, auth };
