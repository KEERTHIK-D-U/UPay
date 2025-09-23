// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: 'studio-5229902927-2c073',
  appId: '1:813894705324:web:053c1bbe923cbeac317f09',
  apiKey: 'AIzaSyAZqpkNaRWjZotlLux9XSh5Y5IbzBaioiE',
  authDomain: 'studio-5229902927-2c073.firebaseapp.com',
  messagingSenderId: '813894705324',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
