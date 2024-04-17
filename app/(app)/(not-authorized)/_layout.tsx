import { useScreenOptions } from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { Redirect, Stack } from 'expo-router'
import { useAtom } from 'jotai'

export const unstable_settings = {
  initialRouteName: 'sign-in',
}

export default function NotAuthorizedLayout() {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const isSignedIn = appStore?.user?.is_signed_in
  useScreenOptions({
    headerShown: false,
  })
  if (isSignedIn === true) {
    // return <Redirect href="/home" />
    return <Redirect href="/training" />
  }

  return <Stack />
}
