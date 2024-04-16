import { StatusBar } from '@Evolui/components'
import { AbsoluteFullFill, Loader } from '@Evolui/design-system'
import { useCallback, useEffect, useNavigationTheme, useRouterNotifications } from '@Evolui/hooks'
import useFirestoreData from '@Evolui/hooks/firebase/useFirestoreData'
import { Providers } from '@Evolui/providers'
import { AppStore, appStoreAtom } from '@Evolui/store'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ThemeProvider } from '@react-navigation/native'
import { Slot, useRouter } from 'expo-router'
import { useAtom } from 'jotai'

export const unstable_settings = {
  initialRouteName: 'index',
}

const Layout = () => {
  const { push } = useRouter()

  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  const { firestoreData, loading, error } = useFirestoreData(
    'document',
    `users/${appStore?.user?.uid}`
  )
  const navigateToSignUp = useCallback(() => push('/sign-up'), [push])

  useEffect(() => {
    if (firestoreData) {
      console.log('[firestoreData DONE]')
    }
  }, [firestoreData])

  useEffect(() => {
    const loadState = async () => {
      const storedValue = await AsyncStorage.getItem('appStore')
      if (storedValue && !appStore) {
        console.log('[AsyncStorage DONE]')
        const asyncStorageData: AppStore = JSON.parse(storedValue)
        setAppStore(asyncStorageData)
      } else {
        navigateToSignUp()
      }
    }

    loadState()
  }, [])

  useEffect(() => {
    const saveState = async () => {
      if (appStore) {
        console.log('[appStoreData DONE]', appStore)
        await AsyncStorage.setItem('appStore', JSON.stringify(appStore))
      }
    }

    saveState()
  }, [appStore])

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
