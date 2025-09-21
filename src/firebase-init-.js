// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6YTZESxa5v7yPJtfNAMnzYKPGSUsJ6dk",
  authDomain: "explore-email-password-a-55334.firebaseapp.com",
  projectId: "explore-email-password-a-55334",
  storageBucket: "explore-email-password-a-55334.firebasestorage.app",
  messagingSenderId: "936821907390",
  appId: "1:936821907390:web:89b58a38ab52859bace3ef"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
 export const auth = getAuth(app);