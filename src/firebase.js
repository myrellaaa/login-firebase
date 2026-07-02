import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC0wUK_FLUC7w23t87_SDodYK5ZmM3MPJE",
  authDomain: "login-firebase-7aa3e.firebaseapp.com",
  projectId: "login-firebase-7aa3e",
  storageBucket: "login-firebase-7aa3e.firebasestorage.app",
  messagingSenderId: "893129991770",
  appId: "1:893129991770:web:31cf24cf741382024a1a63"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
