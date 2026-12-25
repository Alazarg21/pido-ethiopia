import {
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";

import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

let serviceAccount;

try {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT_JSON
    );
  } else {
    serviceAccount = JSON.parse(
      readFileSync(
        new URL("../serviceAccountKey.json", import.meta.url),
        "utf8"
      )
    );
  }
} catch (error) {
  console.error("Firebase Admin credentials could not be loaded.");
  throw new Error("Invalid or missing Firebase Admin credentials.", { cause: error });
}

const firebaseApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
      });

export const adminDb = getFirestore(firebaseApp);

export default firebaseApp;
