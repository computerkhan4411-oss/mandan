// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCg2pBhcmvr-f7AQ4R6F9Eo6t4QlUMRAic",
  authDomain: "offer-1144.firebaseapp.com",
  projectId: "offer-1144",
  storageBucket: "offer-1144.firebasestorage.app",
  messagingSenderId: "309219065357",
  appId: "1:309219065357:web:f9b71be511f4efc0231f44"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);