// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCP8c5tyumJoVL05rFywkO9LEWgKBn-xzQ",
    authDomain: "eatzo-a7ca1.firebaseapp.com",
    projectId: "eatzo-a7ca1",
    storageBucket: "eatzo-a7ca1.firebasestorage.app",
    messagingSenderId: "776931404086",
    appId: "1:776931404086:web:4c51bb49485ba18fa0ab97",
    measurementId: "G-FD65HLXRVE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
