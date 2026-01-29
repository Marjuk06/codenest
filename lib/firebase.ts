
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
   apiKey: "AIzaSyA63hr21KUNjaSXsrSC6sapU31NRC7YsVM",
  authDomain: "codenestbymarjuk.firebaseapp.com",
  projectId: "codenestbymarjuk",
  storageBucket: "codenestbymarjuk.firebasestorage.app",
  messagingSenderId: "231710390514",
  appId: "1:231710390514:web:ba13f4065ffe28036c786b",
  measurementId: "G-W9QGGHQQ1E"
};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
export const auth = getAuth(app);