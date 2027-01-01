
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAIjh8fV1n2hilVT6Nh-AWWeBiquUAgUU8",
    authDomain: "mosaic-cf0df.firebaseapp.com",
    projectId: "mosaic-cf0df",
    storageBucket: "mosaic-cf0df.firebasestorage.app",
    messagingSenderId: "316410179629",
    appId: "1:316410179629:web:4b7bbe2e959c5922adc8a4",
    measurementId: "G-V4BJCX6PEZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
};
