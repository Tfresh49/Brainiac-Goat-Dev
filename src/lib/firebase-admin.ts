
import admin from 'firebase-admin';

// This is the recommended approach to initialize Firebase Admin SDK in a Next.js app.
// It ensures that the SDK is initialized only once.
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // Replace escaped newlines for .env
        privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
      }),
      databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
    });
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

// A getter function to safely access the initialized Firestore instance.
const getAdminDb = () => {
    // We check if the app is initialized to avoid errors.
    if (admin.apps.length > 0) {
        return admin.firestore();
    }
    // Return null if the admin app isn't initialized, allowing for graceful failure.
    return null;
}

export { getAdminDb };
