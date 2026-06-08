// Firebase configuration
// Replace these placeholder values with your actual Firebase project credentials
// from Firebase Console → Project Settings → Your Apps → SDK setup and configuration

import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'YOUR_MEASUREMENT_ID',
}

// Initialize Firebase
let app, db, auth, storage, analytics

try {
  app = initializeApp(firebaseConfig)
  db = getFirestore(app)
  auth = getAuth(app)
  storage = getStorage(app)
  // Analytics only in production/browser
  if (typeof window !== 'undefined' && firebaseConfig.measurementId !== 'YOUR_MEASUREMENT_ID') {
    analytics = getAnalytics(app)
  }
} catch (error) {
  console.warn('Firebase initialization skipped (no credentials):', error.message)
}

export { app, db, auth, storage, analytics }
export default app

/*
  FIREBASE SERVICES USED IN THIS PROJECT:
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  1. Firestore (db)
     - Store contact form submissions
     - Store project views/interactions
     - Collection: 'contacts', 'analytics'

  2. Authentication (auth)
     - Optional admin panel access
     - Google Sign-In for admin dashboard

  3. Storage (storage)
     - Store project screenshots
     - Serve resume PDF

  4. Analytics
     - Track page views, project clicks, CV downloads

  ENVIRONMENT VARIABLES (.env):
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  VITE_FIREBASE_API_KEY=
  VITE_FIREBASE_AUTH_DOMAIN=
  VITE_FIREBASE_PROJECT_ID=
  VITE_FIREBASE_STORAGE_BUCKET=
  VITE_FIREBASE_MESSAGING_SENDER_ID=
  VITE_FIREBASE_APP_ID=
  VITE_FIREBASE_MEASUREMENT_ID=

  FIRESTORE SECURITY RULES:
  ━━━━━━━━━━━━━━━━━━━━━━━━━
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      // Allow public writes to contacts (form submissions)
      match /contacts/{doc} {
        allow create: if request.resource.data.keys()
          .hasAll(['name','email','message','timestamp']);
        allow read: if false;
      }
      // Public read for projects (future CMS)
      match /projects/{doc} {
        allow read: if true;
        allow write: if request.auth != null;
      }
    }
  }
*/
