import { StatusBar } from '@Evolui/components'
import { AbsoluteFullFill, Loader } from '@Evolui/design-system'
import { useNavigationTheme, useRouterNotifications } from '@Evolui/hooks'
import useUserData from '@Evolui/hooks/user/useUserData'
import { Providers } from '@Evolui/providers'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { ThemeProvider } from '@react-navigation/native'
import { Slot } from 'expo-router'

export const unstable_settings = {
  initialRouteName: 'index',
}

const Layout = () => {
  const { loading, error } = useUserData()

  if (error) {
    logErrorToFirestore('[error] [app/_Layout.tsx useUserData]', error);
  }

  const { navigationTheme } = useNavigationTheme()

  useRouterNotifications() // TODO: check if handling notification deeplinks works correctly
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
