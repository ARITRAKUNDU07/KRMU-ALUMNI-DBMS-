import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyAKodjHp6TpcJwB3PB6oKsdaklYq5csrRE",
    authDomain: "krmualumni.firebaseapp.com",
    projectId: "krmualumni",
    storageBucket: "krmualumni.firebasestorage.app",
    messagingSenderId: "614278811767",
    appId: "1:614278811767:web:00d11e567960410664f672",
    measurementId: "G-5YMDZZPN3K",
    databaseURL: "https://krmualumni-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);