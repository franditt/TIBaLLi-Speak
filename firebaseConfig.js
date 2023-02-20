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

import { getStorage} from 'firebase/storage'; 
//import firebase from "firebase";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2uwiOC5jArHvc9U97m_79Q_3Kjklzppc",
  authDomain: "tiballimobileappfilesonline.firebaseapp.com",
  projectId: "tiballimobileappfilesonline",
  storageBucket: "tiballimobileappfilesonline.appspot.com",
  messagingSenderId: "35444667183",
  appId: "1:35444667183:web:87c8cd4476126d9bebe7da"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//firebase.initializeApp(firebaseConfig);
export const storage = getStorage(app);
//export default app;