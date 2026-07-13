// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqosamBEmt6uDJtiEfbFpQnkYlSRe2EGI",
  authDomain: "plate-recognizer-6f271.firebaseapp.com",
  projectId: "plate-recognizer-6f271",
  storageBucket: "plate-recognizer-6f271.firebasestorage.app",
  messagingSenderId: "1086536584894",
  appId: "1:1086536584894:web:d9ca5b0986aaa7547858ef"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db  = getFirestore(app);
