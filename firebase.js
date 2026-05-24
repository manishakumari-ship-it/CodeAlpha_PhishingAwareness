// Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { 
  getAuth 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { 
  getFirestore 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyC20odgrYeBHIcHedf1bN9oTRDI0g9L-RQ",
  authDomain: "phishshield-495ed.firebaseapp.com",
  projectId: "phishshield-495ed",
  storageBucket: "phishshield-495ed.firebasestorage.app",
  messagingSenderId: "273280523595",
  appId: "1:273280523595:web:807351badf42a665bd9cce"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firebase Services
const auth = getAuth(app);

const db = getFirestore(app);


// Export Services
export { auth, db };