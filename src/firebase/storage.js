import { getFirebaseStorage } from "./firebase";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

// Upload a document.
// Call this only after the backend has authorized the operation.
export const uploadDocument = async (file, storagePath) => {
  if (!file) {
    throw new Error("A file is required.");
  }

  if (!storagePath || storagePath.startsWith("/")) {
    throw new Error("A valid storage path is required.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File size must not exceed 10 MB.");
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Unsupported file type.");
  }

  const storage = await getFirebaseStorage();
  const { ref, uploadBytes } = await import("firebase/storage");

  const fileRef = ref(storage, storagePath);

  const result = await uploadBytes(fileRef, file, {
    contentType: file.type,
  });

  return {
    fullPath: result.metadata.fullPath,
    name: result.metadata.name,
    contentType: result.metadata.contentType,
    size: result.metadata.size,
  };
};

// Get a document download URL.
export const getDocumentURL = async (storagePath) => {
  if (!storagePath) {
    throw new Error("Storage path is required.");
  }

  const storage = await getFirebaseStorage();
  const { ref, getDownloadURL } = await import("firebase/storage");

  return getDownloadURL(ref(storage, storagePath));
};

// Delete a document.
export const deleteDocument = async (storagePath) => {
  if (!storagePath) {
    throw new Error("Storage path is required.");
  }

  const storage = await getFirebaseStorage();
  const { ref, deleteObject } = await import("firebase/storage");

  await deleteObject(ref(storage, storagePath));
};
