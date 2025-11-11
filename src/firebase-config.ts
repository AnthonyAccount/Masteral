// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyDmPk8Wwawhj6cs_Z8Oau1UNw2rE0Eq5Vk",
  authDomain: "stienrollment-2deb9.firebaseapp.com",
  projectId: "stienrollment-2deb9",
  storageBucket: "stienrollment-2deb9.firebasestorage.app",
  messagingSenderId: "595157590789",
  appId: "1:595157590789:web:d67b4a5f5ed6f8ea834d6c",
  measurementId: "G-2PFM8M5TH3"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Conditionally initialize Analytics
export let analytics;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});
