import { initializeApp } from 'firebase/app';
// authentication
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
// firestore
import { getFirestore } from 'firebase/firestore';
// cloud storage
import { getStorage } from "firebase/storage";

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDVChEs14dYQ8IBb-d-OzJ64eTU_uWGqLA",
  authDomain: "evolui-446c3.firebaseapp.com",
  projectId: "evolui-446c3",
  storageBucket: "evolui-446c3.appspot.com",
  messagingSenderId: "12419751937",
  appId: "1:12419751937:web:8aa791ec9ee0cf4d0c2000",
  measurementId: "G-KC4Y16LEP4"
};

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
const firestore = getFirestore();
const storage = getStorage();


const loginMethods = {
  apple: 'https://evolui-446c3.firebaseapp.com/__/auth/handler'
}

export { auth, firestore, storage };