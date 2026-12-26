import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { doc, getFirestore } from 'firebase/firestore';

export const ADMIN_EMAIL = 'snrypblc@gmail.com';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCndHLsuGYcxMl4u1A702zRyVWIe43nauk',
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'warga-sebelah-app.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'warga-sebelah-app',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'warga-sebelah-app.firebasestorage.app',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1086221921919',
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID || '1:1086221921919:web:1d2c11a6e7ec5aada6194a',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const SITE_CONFIG_DOC_REF = doc(db, 'siteConfig', 'main');
