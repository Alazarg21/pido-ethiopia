import { getDb } from "./firebase";

// Create a profile only when one does not already exist.
export const createUserProfile = async (user, additionalData = {}) => {
  if (!user?.uid) {
    throw new Error("An authenticated user is required.");
  }

  const db = await getDb();
  const { serverTimestamp, doc, runTransaction } = await import(
    "firebase/firestore"
  );

  const userRef = doc(db, "users", user.uid);

  return runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);

    if (snapshot.exists()) {
      return snapshot.data();
    }

    const profile = {
      uid: user.uid,
      displayName: additionalData.displayName || user.displayName || "",
      email: user.email || "",
      photoURL: user.photoURL || "",
      phoneNumber: user.phoneNumber || "",
      accountStatus: "PENDING",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    transaction.set(userRef, profile);

    return profile;
  });
};

// Retrieve a user's profile.
export const getUserProfile = async (uid) => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  const db = await getDb();
  const { doc, getDoc } = await import("firebase/firestore");

  const snapshot = await getDoc(doc(db, "users", uid));

  return snapshot.exists() ? snapshot.data() : null;
};

// Update permitted profile information.
export const updateUserProfile = async (uid, updates) => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  const allowedFields = ["displayName", "phoneNumber", "photoURL"];

  const safeUpdates = Object.fromEntries(
    Object.entries(updates).filter(([key]) =>
      allowedFields.includes(key)
    )
  );

  if (Object.keys(safeUpdates).length === 0) {
    throw new Error("No permitted profile fields were provided.");
  }

  const db = await getDb();
  const { doc, updateDoc, serverTimestamp } = await import(
    "firebase/firestore"
  );

  safeUpdates.updatedAt = serverTimestamp();

  await updateDoc(doc(db, "users", uid), safeUpdates);
};

// Retrieve a user's own profile.
export const getMyUserProfile = async (uid) => {
  return getUserProfile(uid);
};
