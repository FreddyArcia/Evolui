import { LandingScreen } from '@Evolui/screens/LandingScreen'
import { appStoreAtom } from '@Evolui/store'

import { Redirect } from 'expo-router'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { Platform } from 'react-native'

export default function Root() {
  // const [appStore] = useAtom(appStoreAtom)
  // const [isSignedIn, setIsSignedIn] = useState<boolean | null>(null)

  // useEffect(() => {
  //   if (!appStore?.user?.uid) {
  //     setIsSignedIn(false)
  //   } else {
  //     setIsSignedIn(true)
  //   }
  // }, [appStore])

  // if (!isSignedIn) {
  //   return <Redirect href="/sign-in" />
  // }

  if (Platform.OS === 'web') {
    return <LandingScreen />
  }

  // return <Redirect href="/home" />

  return <Redirect href={'/training'} />
}
