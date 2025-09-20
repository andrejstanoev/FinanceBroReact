
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCzV4icA8ynE6QbPQ3Ym7Ae-IisAQ9ML9w",
  authDomain: "financefriend-280ad.firebaseapp.com",
  projectId: "financefriend-280ad",
  storageBucket: "financefriend-280ad.appspot.com",
  messagingSenderId: "238587586797",
  appId: "1:238587586797:web:5ea48c294e8cf59292c4e4",
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth();
export const db = getFirestore(app);
export default app;
