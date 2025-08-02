
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// We are not using Firebase Storage anymore, so we can remove it.
// import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC6DubpvMUuY4ruPq9hXCAsyEhSGhf51Io",
  authDomain: "brainiac-goat-dev.firebaseapp.com",
  projectId: "brainiac-goat-dev",
  storageBucket: "brainiac-goat-dev.appspot.com",
  messagingSenderId: "41266441671",
  appId: "1:41266441671:web:4c173e7545070f51e63de2"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
// We are not using Firebase Storage anymore, so we can remove it.
// const storage = getStorage(app);
const auth = getAuth(app);

export { app, db, auth };
