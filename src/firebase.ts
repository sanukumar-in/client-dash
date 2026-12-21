import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAgOLXpe7mwf0G_B4_BkqQsKJHRBay2u0c",
    authDomain: "clientdash-6bed1.firebaseapp.com",
    projectId: "clientdash-6bed1",
    storageBucket: "clientdash-6bed1.firebasestorage.app",
    messagingSenderId: "14896981411",
    appId: "1:14896981411:web:392ebee21ed507c09be616"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);