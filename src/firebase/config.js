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
// console.log('[firebaseConfig]', firebaseConfig)
const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
const firestore = getFirestore();
const storage = getStorage();

export const expoClientId = '12419751937-kmj1ga5sor81832s5bjmrj0ss9k52ci0.apps.googleusercontent.com';
export const iosClientId = '12419751937-88epqtgut39hmo56l0nirvpm7qbnq490.apps.googleusercontent.com';
export const androidClientId = '12419751937-88epqtgut39hmo56l0nirvpm7qbnq490.apps.googleusercontent.com';
export { auth, firestore, storage };