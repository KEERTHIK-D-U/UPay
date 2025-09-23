// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyA6BP1ldhLpAOEMwVqsmqj1VsezSnyIFZQ',
  authDomain: 'upay-ea4bf.firebaseapp.com',
  projectId: 'upay-ea4bf',
  storageBucket: 'upay-ea4bf.firebasestorage.app',
  messagingSenderId: '484069758548',
  appId: '1:484069758548:web:3c8da20d93d3314b673fc1',
  measurementId: 'G-KTV6XTPZXG',
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
