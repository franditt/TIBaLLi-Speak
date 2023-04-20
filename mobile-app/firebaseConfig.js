// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Optionally import the services that you want to use
// import {...} from "firebase/auth";
// import {...} from "firebase/database";
// import {...} from "firebase/firestore";
// import {...} from "firebase/functions";
// import {...} from "firebase/storage";

import { getStorage } from "firebase/storage";
//import firebase from "firebase";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQfYpEKoWjaPImkksc0faxinNt8w2AFY4",
  authDomain: "dagbani-speak.firebaseapp.com",
  projectId: "dagbani-speak",
  storageBucket: "dagbani-speak.appspot.com",
  messagingSenderId: "50787431669",
  appId: "1:50787431669:web:8a9e28a5b0e45d813c41bc",
  measurementId: "G-CY8Z032BHK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//firebase.initializeApp(firebaseConfig);
export const storage = getStorage(app);
//export default app;
