// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// REPLACEMENT REQUIRED:
// Paste the config object you copied from the Firebase Console below.
const firebaseConfig = {
    apiKey: "AIzaSyAw-6_qqTY0zpiiJXNcuL5J44Dx6KPry8g",
    authDomain: "client-cms-8f39a.firebaseapp.com",
    projectId: "client-cms-8f39a",
    storageBucket: "client-cms-8f39a.firebasestorage.app",
    messagingSenderId: "537585793282",
    appId: "1:537585793282:web:0a1c1200cc02f10085aa1b",
    measurementId: "G-KP0EGJE05L"
};

// 1. Initialize Firebase (Connects the app)
const app = initializeApp(firebaseConfig);

// 2. Initialize Services (Starts the specific tools)
const db = getFirestore(app); // The Database (for text data)
const storage = getStorage(app); // The Storage (for images)

// 3. Export them so other files can use them
export { db, storage, app };