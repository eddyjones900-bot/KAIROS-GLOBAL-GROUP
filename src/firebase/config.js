// Configuration Firebase pour KAIROS GLOBAL GROUP
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuration Firebase - À remplacer avec vos propres credentials
const firebaseConfig = {
  apiKey: "AIzaSyDummyKeyForDevelopmentOnly",
  authDomain: "kairos-global-group-dev.firebaseapp.com",
  projectId: "kairos-global-group-dev",
  storageBucket: "kairos-global-group-dev.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);

// Services Firebase
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Export par défaut pour une utilisation facile
export default app;