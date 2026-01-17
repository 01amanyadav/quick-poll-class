// Firebase Configuration Template
// Copy this file to firebase-config.js and replace with your Firebase project configuration

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase (only if not already initialized)
// This will be called after Firebase scripts are loaded
function initializeFirebase() {
  if (typeof firebase === 'undefined') {
    // Firebase scripts not loaded yet, wait and retry (max 50 attempts = 5 seconds)
    if (typeof initializeFirebase.attempts === 'undefined') {
      initializeFirebase.attempts = 0;
    }
    initializeFirebase.attempts++;
    
    if (initializeFirebase.attempts < 50) {
      setTimeout(initializeFirebase, 100);
    } else {
      console.error('Firebase scripts failed to load. Please check your internet connection and refresh the page.');
    }
    return;
  }
  
  try {
    // Check if Firebase is already initialized
    if (!firebase.apps || firebase.apps.length === 0) {
      firebase.initializeApp(firebaseConfig);
      console.log('Firebase initialized successfully');
    } else {
      console.log('Firebase already initialized');
    }
  } catch (error) {
    console.error('Firebase initialization error:', error);
    console.error('Config used:', firebaseConfig);
  }
}

// Wait for DOM to be ready, then initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeFirebase);
} else {
  // DOM already ready, start initialization
  initializeFirebase();
}

