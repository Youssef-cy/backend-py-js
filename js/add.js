// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHg6prn8KKDCWZh-1ADYWAbrFZHO2m-Zo",
  authDomain: "test-backend-ce7ed.firebaseapp.com",
  projectId: "test-backend-ce7ed",
  storageBucket: "test-backend-ce7ed.firebasestorage.app",
  messagingSenderId: "644668292239",
  appId: "1:644668292239:web:f47ae6c6b208b85258c4fa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// add data 
 async function addData() {
    try {
      const docRef = await addDoc(collection(db, "users"), {
        name: "Youssef",
        role: "developer",
        createdAt: new Date()
      });
      console.log("✅ Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  }

  // Call function
  addData();


