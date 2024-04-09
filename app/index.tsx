import { LandingScreen } from '@Evolui/screens/LandingScreen'
import { appStoreAtom } from '@Evolui/store'

import { Redirect } from 'expo-router'
import { useAtom } from 'jotai'
import { useMemo } from 'react'
import { Platform } from 'react-native'

export default function Root() {
  const [appStore] = useAtom(appStoreAtom)
  const isSignedIn = useMemo(()=> { return appStore?.user?.is_signed_in}, [appStore])


  if (!isSignedIn) {
    return <Redirect href="/sign-in" />
  }

  if (Platform.OS === 'web') {
    return <LandingScreen />
  }
  
  // return <Redirect href="/home" />

  return <Redirect href={'/training'} />
  
}
