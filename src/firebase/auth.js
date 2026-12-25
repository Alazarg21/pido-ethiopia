import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { auth } from "./firebase";
import { createUserProfile } from "./firestore";

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account",
});

// Convert Firebase errors into understandable messages.
export const getAuthErrorMessage = (error) => {
  const code = error?.code || "";

  const messages = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/user-not-found": "No account was found with this email address.",
    "auth/wrong-password": "The password you entered is incorrect.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/email-already-in-use": "This email address already has an account.",
    "auth/weak-password": "Please choose a stronger password.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/network-request-failed":
      "A network error occurred. Check your internet connection and try again.",
    "auth/popup-closed-by-user":
      "Google sign-in was cancelled. Please try again.",
    "auth/popup-blocked":
      "Your browser blocked the Google sign-in popup. Allow popups for this website and try again.",
    "auth/cancelled-popup-request":
      "Another sign-in request is already in progress.",
    "auth/unauthorized-domain":
      "This website domain is not authorized in Firebase Authentication.",
    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase.",
    "auth/account-exists-with-different-credential":
      "An account already exists with this email using another sign-in method.",
    "auth/user-disabled":
      "This account has been disabled. Please contact the administrator.",
    "auth/operation-not-supported-in-this-environment":
      "This browser environment does not support this authentication operation.",
    "auth/web-storage-unsupported":
      "Your browser does not support the storage required for authentication.",
    "permission-denied":
      "Access to your account profile was denied. Please contact the administrator.",
  };

  if (messages[code]) return messages[code];

  if (
    error?.message?.toLowerCase().includes("network") ||
    error?.message?.toLowerCase().includes("fetch")
  ) {
    return "Unable to connect to the authentication service. Check your internet connection.";
  }

  return "Something went wrong. Please try again. If the problem continues, contact PIDO support.";
};

// Register with email and password.
export const registerWithEmail = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: name,
    });

    await createUserProfile(userCredential.user, {
      displayName: name,
    });

    return userCredential.user;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;
  }
};

// Login with email and password.
export const loginWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return userCredential.user;
  } catch (error) {
    console.error("Email login error:", error);
    throw error;
  }
};

// Login with Google using a popup.
export const loginWithGoogle = async () => {
  try {
    const userCredential = await signInWithPopup(auth, googleProvider);
    const user = userCredential.user;

    // Synchronize the PIDO profile without interrupting authentication.
    try {
      await createUserProfile(user);
    } catch (profileError) {
      console.error("Google profile synchronization error:", profileError);
    }

    return user;
  } catch (error) {
    console.error("Google popup authentication error:", error);
    throw error;
  }
};

// Logout.
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Sign-out error:", error);
    throw error;
  }
};

// Reset password.
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error("Password reset error:", error);
    throw error;
  }
};

// Monitor authentication state.
export const subscribeToAuthChanges = (callback, onError) => {
  return onAuthStateChanged(auth, callback, onError);
};

// Get current authenticated user.
export const getCurrentUser = () => auth.currentUser;