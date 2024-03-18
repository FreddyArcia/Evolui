import { StatusBar } from '@Evolui/components'
import { AbsoluteFullFill, Loader } from '@Evolui/design-system'
import { useEffect, useNavigationTheme, useRouterNotifications } from '@Evolui/hooks'
import { Providers } from '@Evolui/providers'
import { AppStore, appStoreAtom } from '@Evolui/store'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ThemeProvider } from '@react-navigation/native'
import { Slot } from 'expo-router'
import { useAtom } from 'jotai'

export const unstable_settings = {
  initialRouteName: 'index',
}

const Layout = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const isSignedIn = appStore?.user?.is_signed_in

  useEffect(() => {
    const loadState = async () => {
      const storedValue = await AsyncStorage.getItem('appStore');
      if (storedValue && !appStore) {
        const asyncStorageData:AppStore = JSON.parse(storedValue)
        setAppStore(JSON.parse(storedValue));
        console.log('\n[AsyncStorage user data]\n', asyncStorageData.user);
      }
    };

    loadState();
  }, []);

  useEffect(() => {
    const saveState = async () => {
      if (appStore) {
        await AsyncStorage.setItem('appStore', JSON.stringify(appStore));
        console.log('\n[App Store user data]\n', appStore.user);
      }
    };

    saveState();
  }, [appStore]);

  const { navigationTheme } = useNavigationTheme()

  useRouterNotifications() // TODO: check if handling notification deeplinks works correctly

  if (isSignedIn === null) {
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
