// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore  } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_-RXyWS5mrHQQUrwgF3-B0GxSI0O127o",
  authDomain: "like-share-khan.firebaseapp.com",
  projectId: "like-share-khan",
  storageBucket: "like-share-khan.firebasestorage.app",
  messagingSenderId: "268503541232",
  appId: "1:268503541232:web:3f632ad003da0f65752935"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);