
import admin from 'firebase-admin';

// This function initializes and returns the Firestore instance, or null if not configured.
function initializeAdminApp() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const hasRequiredEnvVars =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY;

  if (!hasRequiredEnvVars) {
    console.warn(
      'Firebase Admin SDK is not configured. Server-side data fetching will be disabled. Please add NEXT_PUBLIC_FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to your .env.local file.'
    );
    return null;
  }

  try {
    const adminApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      }),
      databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
    });
    return adminApp;
  } catch (error) {
    console.error('Firebase admin initialization error', error);
    return null;
  }
}

const adminApp = initializeAdminApp();
const db = adminApp ? admin.firestore() : null;

export default db;
