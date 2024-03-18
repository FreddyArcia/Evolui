import { AppStore, appStoreAtom } from '@Evolui/store'
import { Redirect, Stack } from 'expo-router'
import { useAtom } from 'jotai'

export const unstable_settings = {
  initialRouteName: '(tabs)',
}

export default function AuthorizedLayout() {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const isSignedIn = appStore?.user?.is_signed_in

  if (isSignedIn === false) {
    return <Redirect href="/sign-in" />
  }

  return <Stack screenOptions={{ headerBackTitleVisible: false }} />
}
