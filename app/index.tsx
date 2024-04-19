import { LandingScreen } from '@Evolui/screens/LandingScreen'
import { AppStore } from '@Evolui/store'

import { Redirect } from 'expo-router'
import { useEffect, useState } from 'react'
import { Platform } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { logErrorToFirestore } from '@Evolui/utils/logError'

export default function Root() {
  const [isSignedIn, setIsSignedIn] = useState<boolean | null>(null)

  useEffect(() => {
    const checkSignIn = async () => {
      try {
        const storedValue = await AsyncStorage.getItem('appStore');
        if (storedValue) {
          const asyncStorageData: AppStore = JSON.parse(storedValue);
          console.log('\n[asyncStorageData]\n', asyncStorageData);
          setIsSignedIn(asyncStorageData?.user?.is_signed_in!);
        } else {
          setIsSignedIn(false); // Asumir no firmado si no hay datos
        }
      } catch (error) {
        logErrorToFirestore('Failed to fetch or parse AsyncStorage data', error);
        setIsSignedIn(false); // Manejar como no firmado en caso de error
      }
    };
    checkSignIn();
  }, []);

  useEffect(() => {
    console.log('[[[[isSignedIn]]]]', isSignedIn);
  }, [isSignedIn]);

  if (!isSignedIn) {
    return <Redirect href="/sign-in" />
  }

  if (Platform.OS === 'web') {
    return <LandingScreen />
  }

  // return <Redirect href="/home" />

  return <Redirect href={'/training'} />
}
