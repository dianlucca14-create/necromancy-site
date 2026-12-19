import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA6nbf4CJNqhgQ9AjKn9s3zYf0IJ1P_djs",
  authDomain: "necromancy-ffca7.firebaseapp.com",
  projectId: "necromancy-ffca7",
  storageBucket: "necromancy-ffca7.firebasestorage.app",
  messagingSenderId: "736140028712",
  appId: "1:736140028712:web:c29e4638a309c0d0c4be1d",
  measurementId: "G-4FD1JP5ZZ5"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
