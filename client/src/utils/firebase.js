
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "hiremind-b0d8d.firebaseapp.com",
  projectId: "hiremind-b0d8d",
  storageBucket: "hiremind-b0d8d.firebasestorage.app",
  messagingSenderId: "133041097848",
  appId: "1:133041097848:web:a4566681e901f0c3d0f18d"
};
const app = initializeApp(firebaseConfig);

const auth= getAuth(app)
const provider= new GoogleAuthProvider()

export {auth, provider}