  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } 
    from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

  const firebaseConfig = {
   apiKey: "AIzaSyBHg6prn8KKDCWZh-1ADYWAbrFZHO2m-Zo",
   authDomain: "test-backend-ce7ed.firebaseapp.com",
   projectId: "test-backend-ce7ed",
   storageBucket: "test-backend-ce7ed.firebasestorage.app",
   messagingSenderId: "644668292239",
   appId: "1:644668292239:web:f47ae6c6b208b85258c4fa"
 };
 

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  // signup
  async function signUp() {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, "testuser@example.com", "StrongPass123");
      console.log("✅ User created:", userCredential.user);
    } catch (error) {
      console.error("❌ Error:", error.message);
    }
  }

  // signin
  async function signIn() {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, "testuser@example.com", "StrongPass123");
      console.log("✅ Logged in:", userCredential.user);
    } catch (error) {
      console.error("❌ Error:", error.message);
    }
  }

  // logout
  async function logOut() {
    await signOut(auth);
    console.log("👋 User signed out");
  }

  // جرب
  signUp();
  // signIn();
  // logOut();
