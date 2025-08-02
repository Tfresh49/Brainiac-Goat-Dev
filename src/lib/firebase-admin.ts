
import admin from 'firebase-admin';

// This function initializes and returns the Firestore instance, or null if not configured.
function initializeAdminApp() {
  const hasRequiredEnvVars =
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY;

  if (admin.apps.length) {
    return admin.firestore();
  }

  if (!hasRequiredEnvVars) {
    console.warn(
      'Firebase Admin SDK is not configured. Server-side data fetching will be disabled. Please add NEXT_PUBLIC_FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to your .env.local file.'
    );
    return null;
  }

  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      }),
      databaseURL: `https://${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}.firebaseio.com`,
    });
     return admin.firestore();
  } catch (error) {
    console.error('Firebase admin initialization error', error);
     if (error instanceof Error) {
       throw new Error(`Failed to initialize Firebase Admin SDK: ${error.message}`);
     }
     throw new Error('An unknown error occurred during Firebase Admin SDK initialization.');
  }
}

const db = initializeAdminApp();
export default db;
