import { getDb } from "./firebase";

// Get one organization by ID.
export const getOrganization = async (organizationId) => {
  if (!organizationId) {
    throw new Error("Organization ID is required.");
  }

  const db = await getDb();
  const { doc, getDoc } = await import("firebase/firestore");

  const snapshot = await getDoc(
    doc(db, "organizations", organizationId)
  );

  return snapshot.exists() ? snapshot.data() : null;
};

// Get approved organizations for a user.
export const getMyOrganizations = async (uid) => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  const db = await getDb();
  const { collection, getDocs, query, where } = await import(
    "firebase/firestore"
  );

  const membershipsQuery = query(
    collection(db, "memberships"),
    where("userId", "==", uid),
    where("status", "==", "APPROVED")
  );

  const membershipsSnapshot = await getDocs(membershipsQuery);

  const organizationIds = membershipsSnapshot.docs.map(
    (membership) => membership.data().organizationId
  );

  const organizations = await Promise.all(
    organizationIds.map((id) => getOrganization(id))
  );

  return organizations.filter(Boolean);
};

// Get organization membership records.
export const getOrganizationMembers = async (organizationId) => {
  if (!organizationId) {
    throw new Error("Organization ID is required.");
  }

  const db = await getDb();
  const { collection, getDocs, query, where, orderBy } = await import(
    "firebase/firestore"
  );

  const membersQuery = query(
    collection(db, "memberships"),
    where("organizationId", "==", organizationId),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(membersQuery);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};
