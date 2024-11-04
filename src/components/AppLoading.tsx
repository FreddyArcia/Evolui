import { AbsoluteFullFill, Loader, Center } from '@Evolui/design-system/components'
import { useBoolean, useCachedResources, useFonts } from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import * as SplashScreen from 'expo-splash-screen'
import { useAtom } from 'jotai'
import { FC, PropsWithChildren, useCallback, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'

SplashScreen.preventAutoHideAsync()

export const AppLoading: FC<PropsWithChildren> = ({ children }) => {
  const isLoadingComplete = useCachedResources()
  const [fontsLoaded, fontError] = useFonts({
    Lato_100Thin: require('../../assets/fonts/Lato_Thin.ttf'),
    Lato_300Light: require('../../assets/fonts/Lato_Light.ttf'),
    Lato_400Regular: require('../../assets/fonts/Lato_Regular.ttf'),
    Lato_700Bold: require('../../assets/fonts/Lato_Bold.ttf'),
    Lato_900Black: require('../../assets/fonts/Lato_Black.ttf'),

    IcoMoon: require('../../assets/icomoon/icomoon.ttf'),

    Montserrat_100: require('../../assets/fonts/Montserrat/Montserrat-Thin.ttf'),
    Montserrat_200: require('../../assets/fonts/Montserrat/Montserrat-ExtraLight.ttf'),
    Montserrat_300: require('../../assets/fonts/Montserrat/Montserrat-Light.ttf'),
    Montserrat_400: require('../../assets/fonts/Montserrat/Montserrat-Regular.ttf'),
    Montserrat_500: require('../../assets/fonts/Montserrat/Montserrat-Medium.ttf'),
    Montserrat_600: require('../../assets/fonts/Montserrat/Montserrat-SemiBold.ttf'),
    Montserrat_700: require('../../assets/fonts/Montserrat/Montserrat-Bold.ttf'),
    Montserrat_800: require('../../assets/fonts/Montserrat/Montserrat-ExtraBold.ttf'),
    Montserrat_900: require('../../assets/fonts/Montserrat/Montserrat-Black.ttf'),

    Poppins_100: require('../../assets/fonts/Poppins/Poppins-Thin.ttf'),
    Poppins_200: require('../../assets/fonts/Poppins/Poppins-ExtraLight.ttf'),
    Poppins_300: require('../../assets/fonts/Poppins/Poppins-Light.ttf'),
    Poppins_400: require('../../assets/fonts/Poppins/Poppins-Regular.ttf'),
    Poppins_500: require('../../assets/fonts/Poppins/Poppins-Medium.ttf'),
    Poppins_600: require('../../assets/fonts/Poppins/Poppins-SemiBold.ttf'),
    Poppins_700: require('../../assets/fonts/Poppins/Poppins-Bold.ttf'),
    Poppins_800: require('../../assets/fonts/Poppins/Poppins-ExtraBold.ttf'),
    Poppins_900: require('../../assets/fonts/Poppins/Poppins-Black.ttf'),
  })

  // Delay loading logic was made to prevent displaying empty screen after splash screen will hide
  const [isDelayLoading, setIsDelayLoading] = useBoolean(true)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const isSignedIn = appStore?.user?.is_signed_in

  useEffect(() => {
    async function prepare() {
      try {
        // Keep the splash screen visible while we fetch resources
        await SplashScreen.preventAutoHideAsync()
      } catch (error) {
        logErrorToFirestore('[AppLoading]', error)
        console.warn(error)
      }
    }

    prepare()
  }, [])

  const onLayoutRootView = useCallback(async () => {
    try {
      // Source: https://docs.expo.dev/versions/latest/sdk/splash-screen/#usage
      // This tells the splash screen to hide immediately! If we call this after
      // `prepare`, then we may see a blank screen while the app is
      // loading its initial state and rendering its first pixels. So instead,
      // we hide the splash screen once we know the root view has already
      // performed layout.
      if (fontsLoaded || fontError) {
        await SplashScreen.hideAsync()
      }
    } catch {
      logErrorToFirestore('[AppLoading]', 'There was some error while hiding splash screen')
      console.log('There was some error while hiding splash screen')
    }
  }, [fontsLoaded, fontError])

  const isLoading = !isLoadingComplete || isSignedIn === null

  useEffect(() => {
    if (!isLoading) {
      setTimeout(() => {
        setIsDelayLoading.off()
      }, 200)
    }
  }, [isLoading, setIsDelayLoading])

  if (!fontsLoaded && !fontError) {
    return null
  }

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      {isLoading ? null : children}
      {isLoading || isDelayLoading ? (
        <AbsoluteFullFill bg="fg.white">
          <Center flex={1}>
            <Loader type="bubbles" />
          </Center>
        </AbsoluteFullFill>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
