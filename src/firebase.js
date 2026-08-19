import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

// ---------------------------------------------------------------------------
// Reemplaza estos valores por los de TU propio proyecto de Firebase.
// Los encuentras en: Firebase Console → ⚙️ Configuración del proyecto →
// "Tus apps" → selecciona la app web (o crea una) → "SDK setup and configuration".
// Ver el paso a paso completo en server/README.md (sección Firebase).
// ---------------------------------------------------------------------------
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Si todavía no configuraste tus variables VITE_FIREBASE_*, esto evita que la
// app se rompa por completo: el login con nombre sigue funcionando igual,
// solo los botones de Google/Facebook no harán nada hasta que completes la
// configuración (ver mensaje en consola).
export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app = null;
let auth = null;

if (firebaseReady) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
} else {
  console.warn(
    "Firebase no está configurado todavía (faltan las variables VITE_FIREBASE_* en tu .env). " +
      "El login con Google/Facebook no funcionará hasta que las completes. Ver server/README.md."
  );
}

export { auth };
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
