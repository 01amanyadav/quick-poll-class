// Firebase Configuration
// Replace these values with your Firebase project configuration

const firebaseConfig = {
  apiKey: "AIzaSyAdkpPBZDpow4VByB8tmaowhnPytmfGq78",
  authDomain: "quick-polls-class.firebaseapp.com",
  databaseURL: "https://quick-polls-class-default-rtdb.firebaseio.com",
  projectId: "quick-polls-class",
  storageBucket: "quick-polls-class.firebasestorage.app",
  messagingSenderId: "594254988414",
  appId: "1:594254988414:web:cabb160c3c31a47100842f",
  measurementId: "G-3JV28X46DP"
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

