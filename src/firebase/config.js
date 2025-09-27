// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// Para usar este proyecto, debes:
// 1. Crear un proyecto en Firebase Console (https://console.firebase.google.com/)
// 2. Habilitar Firestore Database
// 3. Reemplazar estas credenciales con las de tu proyecto
const firebaseConfig = {
  apiKey: "AIzaSyAirYzvINQlJG2PWr8A8-utiSjTmpBt14c",
  authDomain: "testes-reac.firebaseapp.com",
  projectId: "testes-reac",
  storageBucket: "testes-reac.firebasestorage.app",
  messagingSenderId: "319858786005",
  appId: "1:319858786005:web:8b34ca460472e9cb8b6c5c",
  measurementId: "G-Y1XCHGKZD0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;

