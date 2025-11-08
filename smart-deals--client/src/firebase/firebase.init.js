// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB0-nbhA7Qgx1yb8tuIUUjqzSIwNbyLyZk",
  authDomain: "smart-deals-b1cb3.firebaseapp.com",
  projectId: "smart-deals-b1cb3",
  storageBucket: "smart-deals-b1cb3.firebasestorage.app",
  messagingSenderId: "1064654180123",
  appId: "1:1064654180123:web:3374f377d9ec72a2b80dbe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)
