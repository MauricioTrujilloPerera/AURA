import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// auth implementation
import {getAuth} from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
 
// website config options
const firebaseConfig = {
  apiKey: "AIzaSyAkwdNxXI5nvOMsgfpfeVw8z4expHrC4hY",
  authDomain: "aura-6eed4.firebaseapp.com",
  projectId: "aura-6eed4",
  storageBucket: "aura-6eed4.firebasestorage.app",
  messagingSenderId: "104085727697",
  appId: "1:104085727697:web:360933899ed659c05518f0",
  measurementId: "G-YE4Z3MR715"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app) // giving app authentication
export const db = getFirestore(app) // giving app firestore database