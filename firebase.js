import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

// Firebase configuration - SECURE APPROACH
// Option 1: Environment variables (recommended for production)
// Option 2: Local config file (for development)
// Option 3: Direct config (for demo/testing only)

let firebaseConfig;

// Try to load from environment variables first (most secure)
if (process.env.EXPO_PUBLIC_FIREBASE_API_KEY) {
  firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
  };
} else {
  // Try to load from local config file (for development)
  try {
    const localConfig = require('./firebase.config.local.js');
    firebaseConfig = localConfig.default || localConfig;
  } catch (error) {
    // Fallback to demo config (for testing only)
    console.warn('⚠️  Using demo Firebase config. For production, set up environment variables or local config file.');
    firebaseConfig = {
      apiKey: "demo-api-key",
      authDomain: "demo-project.firebaseapp.com",
      projectId: "demo-project",
      storageBucket: "demo-project.appspot.com",
      messagingSenderId: "123456789",
      appId: "demo-app-id"
    };
  }
}

// Initialize Firebase
let app;
let db;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  
  // Enable Firestore emulator in development (optional)
  // if (__DEV__) {
  //   connectFirestoreEmulator(db, 'localhost', 8080);
  // }
  
  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
  // You can still use the app in offline mode even if Firebase fails to initialize
}

export { db };
export default app;
