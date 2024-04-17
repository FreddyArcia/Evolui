import { LandingScreen } from '@Evolui/screens/LandingScreen'
import { AppStore } from '@Evolui/store'

import { Redirect } from 'expo-router'
import { useEffect, useState } from 'react'
import { Platform } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Root() {
  const [isSignedIn, setIsSignedIn] = useState<boolean | null>(null)

  AsyncStorage.getItem('appStore').then((storedValue) => {
    const asyncStorageData: AppStore = JSON.parse(storedValue!)
    console.log('\n[asyncStorageData]\n', asyncStorageData)
    setIsSignedIn(asyncStorageData?.user?.is_signed_in!)
  })
  
  useEffect(() => {
    console.log('[[[[isSignedIn]]]]', isSignedIn)
  }, [isSignedIn])

  if (!isSignedIn) {
    return <Redirect href="/sign-in" />
  }

  if (Platform.OS === 'web') {
    return <LandingScreen />
  }

  // return <Redirect href="/home" />

  return <Redirect href={'/training'} />
}
