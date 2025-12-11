import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCG-fj9vFBvJPrfLxI3jPa7GkrZ93666X4",
  authDomain: "career-compass-5b156.firebaseapp.com",
  projectId: "career-compass-5b156",
  storageBucket: "career-compass-5b156.firebasestorage.app",
  messagingSenderId: "507488703892",
  appId: "1:507488703892:web:5a98709536048a0fde2b81"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;