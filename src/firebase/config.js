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
  apiKey: process.env.EXPO_PUBLIC_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
  storageBucket:process.env.EXPO_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_MEASUREMENT_ID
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