// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCv2fh-FDmbc-b9Bw_4wd8PBqZoffdZMsM",
  authDomain: "smartenergy-44942.firebaseapp.com",
  databaseURL: "https://smartenergy-44942-default-rtdb.firebaseio.com",
  projectId: "smartenergy-44942",
  storageBucket: "smartenergy-44942.firebasestorage.app",
  messagingSenderId: "775343787073",
  appId: "1:775343787073:web:3877902071158ddf32cac0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);