// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqu24vxS7jrSqReSAexhbCIsKOSQaSM5o",
  authDomain: "crudfirebase-41646.firebaseapp.com",
  projectId: "crudfirebase-41646",
  storageBucket: "crudfirebase-41646.firebasestorage.app",
  messagingSenderId: "101773950076",
  appId: "1:101773950076:web:12ea19be6c4290fb0f9df9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);