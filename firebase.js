/* ==========================================================
   LearnNova — firebase.js
   Firebase initialization (App + Authentication)
   Shared by: login.html, signup.html, forgot-password.html, dashboard.html
   ========================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* --------------------------------------------------------
   LearnNova Firebase project config
-------------------------------------------------------- */
const firebaseConfig = {
  apiKey: "AIzaSyAidmqsGSrr6PZZfaotOVDKFBMkjp0b8Lg",
  authDomain: "learnnova-76c32.firebaseapp.com",
  projectId: "learnnova-76c32",
  storageBucket: "learnnova-76c32.firebasestorage.app",
  messagingSenderId: "352352278095",
  appId: "1:352352278095:web:bc44eb548ab8aac98e3c3a",
  measurementId: "G-HP365TLT11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance + Google provider, shared across every page
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {
  auth,
  googleProvider,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged
};