import { StatusBar } from '@Evolui/components'
import { AbsoluteFullFill, Loader } from '@Evolui/design-system'
import { useNavigationTheme, useRouterNotifications } from '@Evolui/hooks'
import useUserData from '@Evolui/hooks/user/useUserData'
import { Providers } from '@Evolui/providers'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { ThemeProvider } from '@react-navigation/native'
import { Slot, useFocusEffect } from 'expo-router'
import { useCallback, useEffect } from 'react'
import * as Notifications from 'expo-notifications'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { scheduleFitnessNotifications } from '@Evolui/lib/scheduleFitnessNotifications'

export const unstable_settings = {
  initialRouteName: 'index',
}

const Layout = () => {
  const { loading, error } = useUserData()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  if (error) {
    logErrorToFirestore('[error] [app/_Layout.tsx useUserData]', error)
  }

  const { navigationTheme } = useNavigationTheme()

  useRouterNotifications()

  useFocusEffect(
    useCallback(() => {
      const userUuid = appStore?.user?.user_uuid;
      if (!userUuid) {
        console.log('No user UUID available for scheduling notifications.');
        return;
      }
      console.log('Screen is in focus');
      scheduleFitnessNotifications(userUuid);
    }, [appStore])
  )

  if (loading) {
    return (
      <AbsoluteFullFill w="full" h="full" justifyContent="center" alignItems="center">
        <Loader type="bubbles" />
      </AbsoluteFullFill>
    )
  }

  return (
    <ThemeProvider value={navigationTheme}>
      <Slot />
    </ThemeProvider>
  )
}

export default function RootLayout() {
  return (
    <Providers>
      <StatusBar />
      <Layout />
    </Providers>
  )
}
