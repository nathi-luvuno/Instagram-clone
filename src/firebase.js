import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBYPSx5GBrodHC34Cp0S4XPL6bpjK3XxgY",
  authDomain: "nkosinathi-luvuno-s-database.firebaseapp.com",
  databaseURL: "https://nkosinathi-luvuno-s-database-default-rtdb.firebaseio.com",
  projectId: "nkosinathi-luvuno-s-database",
  storageBucket: "nkosinathi-luvuno-s-database.firebasestorage.app",
  messagingSenderId: "821973012437",
  appId: "1:821973012437:web:fe5f2ef4c5cd6e43d1375c",
  measurementId: "G-VYLE7WN5PM"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth };