// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCT_C-fi9Sj-39uq-jARPP1YodjvUexhaE",
  authDomain: "aarya-ebike.firebaseapp.com",
  projectId: "aarya-ebike",
  storageBucket: "aarya-ebike.firebasestorage.app",
  messagingSenderId: "436666918604",
  appId: "1:436666918604:web:da11d9c9158060ba2d4469",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
