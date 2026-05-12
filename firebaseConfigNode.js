// Node-safe Firebase config (no Analytics - browser only)
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAKodjHp6TpcJwB3PB6oKsdaklYq5csrRE",
    authDomain: "krmualumni.firebaseapp.com",
    projectId: "krmualumni",
    storageBucket: "krmualumni.firebasestorage.app",
    messagingSenderId: "614278811767",
    appId: "1:614278811767:web:00d11e567960410664f672",
    measurementId: "G-5YMDZZPN3K"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
