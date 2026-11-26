import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import firebaseConfig from "./firebase-applet-config.json";

export const isFirebaseConfigured = Boolean(
  firebaseConfig?.apiKey && firebaseConfig?.projectId
);

/** @type {import("firebase/app").FirebaseApp} */
export const app =
  getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);

/** @type {import("firebase/auth").Auth} */
export const auth = getAuth(app);

/** @type {import("firebase/firestore").Firestore} */
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

/** @type {import("firebase/storage").FirebaseStorage} */
export const storage = getStorage(app);

export { firebaseConfig };
