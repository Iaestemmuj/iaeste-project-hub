/**
 * ============================================================================
 *  FIREBASE PLACEHOLDER — fill this in when connecting the real Firebase project
 * ============================================================================
 *
 * Nothing in the app imports the Firebase SDK yet. Sign-in and offers run on the
 * mock providers in src/services. To switch to Firebase:
 *
 *  1. Set the four VITE_FIREBASE_* variables (see .env.example). They are read
 *     below; no value is hard-coded anywhere in the project.
 *  2. `bun add firebase`, then initialise the app here:
 *
 *       import { initializeApp } from "firebase/app";
 *       import { getAuth } from "firebase/auth";
 *       import { getFirestore } from "firebase/firestore";
 *       export const firebaseApp = initializeApp(firebaseConfig);
 *       export const firebaseAuth = getAuth(firebaseApp);
 *       export const firestore = getFirestore(firebaseApp);
 *
 *  3. Write an AuthAdapter (interface in src/services/authService.ts) backed by
 *     firebaseAuth and pass it to setAuthAdapter(). Firebase signs in with an
 *     email, so map the plain login ID to one there, for example
 *     `${loginId}@<your-domain>`; the UI keeps sending the plain ID.
 *     Read the user's role ("member" | "admin") from a custom claim or a
 *     Firestore document the user cannot write.
 *  4. Write an OffersAdapter (interface in src/services/offersService.ts) backed
 *     by Firestore and pass it to setOffersAdapter().
 *  5. Enforce "only admins write offers, only signed-in members read them" in
 *     Firestore security rules. The checks in the browser are convenience only.
 *
 * Pages and components only talk to authService / offersService, so none of
 * them change.
 */

export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
}

const env = import.meta.env;

export const firebaseConfig: FirebaseWebConfig = {
  apiKey: env["VITE_FIREBASE_API_KEY"] ?? "",
  authDomain: env["VITE_FIREBASE_AUTH_DOMAIN"] ?? "",
  projectId: env["VITE_FIREBASE_PROJECT_ID"] ?? "",
  appId: env["VITE_FIREBASE_APP_ID"] ?? "",
};

/** True once all four VITE_FIREBASE_* variables are set. */
export const isFirebaseConfigured = Object.values(firebaseConfig).every(
  (value) => typeof value === "string" && value.length > 0,
);
