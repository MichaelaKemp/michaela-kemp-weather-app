import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyBPJDnrcaS9nJOU6d3fd_9lN6CYT25d2UE",
  authDomain: "fir-exercise-1e6ef.firebaseapp.com",
  projectId: "fir-exercise-1e6ef",
  storageBucket: "fir-exercise-1e6ef.firebasestorage.app",
  messagingSenderId: "897412782179",
  appId: "1:897412782179:web:738bc49ffc3d2d0d914056"
};

// Initialise Firebase
const app = initializeApp(firebaseConfig);

// Initialise Cloud Firestore and get a reference to the service
export const db = getFirestore(app);