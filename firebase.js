import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbA_tPVjVzF8H_T5WbwIXmgz6xNj_SE60",
  authDomain: "final-project-dd160.firebaseapp.com",
  projectId: "final-project-dd160",
  storageBucket: "final-project-dd160.firebasestorage.app",
  messagingSenderId: "524524920653",
  appId: "1:524524920653:web:1314dd6aeb2c601302e104",
  measurementId: "G-145LDMERP0",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);