import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const requiredConfig = [
  "apiKey",
  "authDomain",
  "projectId",
  "storageBucket",
  "messagingSenderId",
  "appId",
];

const missingConfig = requiredConfig.filter(
  (key) => !firebaseConfig[key]
);

if (missingConfig.length > 0) {
  throw new Error(
    `Missing Firebase configuration: ${missingConfig.join(", ")}`
  );
}

const app = initializeApp(firebaseConfig);

// Authentication is initialized immediately.
export const auth = getAuth(app);

// Firestore is loaded only when a database operation is requested.
let firestorePromise;

export const getDb = () => {
  if (!firestorePromise) {
    firestorePromise = import("firebase/firestore")
      .then(({ getFirestore }) => getFirestore(app))
      .catch((error) => {
        firestorePromise = undefined;
        throw error;
      });
  }

  return firestorePromise;
};

// Firebase Storage is loaded only when a storage operation is requested.
let storagePromise;

export const getFirebaseStorage = () => {
  if (!storagePromise) {
    storagePromise = import("firebase/storage")
      .then(({ getStorage }) => getStorage(app))
      .catch((error) => {
        storagePromise = undefined;
        throw error;
      });
  }

  return storagePromise;
};

export default app;
