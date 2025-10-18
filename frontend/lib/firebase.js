// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // <-- IMPORTANT: Import Auth service

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFvcsb75vDfRD2zD49wyBy3iu3AGSaqSQ", // Use your actual key
  authDomain: "visual-search-engine-6ec4c.firebaseapp.com",
  projectId: "visual-search-engine-6ec4c",
  storageBucket: "visual-search-engine-6ec4c.firebasestorage.app",
  messagingSenderId: "219372267273",
  appId: "1:219372267273:web:726dd667cf43651d3355d8",
  measurementId: "G-HM9CXRCRFJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);

// We'll export 'app' and 'auth' so we can use them in other files
export { app, auth };

// You can initialize Analytics here too if you need it
// const analytics = getAnalytics(app);