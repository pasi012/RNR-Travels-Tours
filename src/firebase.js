// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBb7FSxTvI7Ls9hLbKMZrpGCeHSeSykH-U",
  authDomain: "rnr-travels-and-tours.firebaseapp.com",
  projectId: "rnr-travels-and-tours",
  storageBucket: "rnr-travels-and-tours.firebasestorage.app",
  messagingSenderId: "296696562563",
  appId: "1:296696562563:web:20d55ed3616fcf2e12ecb6",
  measurementId: "G-3MTK12NNPZ"
};

const app = initializeApp(firebaseConfig);

export const storage = getStorage(app);
export const db = getFirestore(app);
