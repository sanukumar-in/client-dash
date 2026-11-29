// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAgOLXpe7mwf0G_B4_BkqQsKJHRBay2u0c",
    authDomain: "clientdash-6bed1.firebaseapp.com",
    projectId: "clientdash-6bed1",
    storageBucket: "clientdash-6bed1.firebasestorage.app",
    messagingSenderId: "14896981411",
    appId: "1:14896981411:web:392ebee21ed507c09be616"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);