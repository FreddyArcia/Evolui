import { Box, Button, Icon, Pressable, Spacer } from '@Evolui/design-system'
import { useCallback, useTranslation } from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useRouter } from 'expo-router'
import { useAtom } from 'jotai'
import { StyleSheet, Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export function LandingHeader({ tools }: Readonly<{ tools?: JSX.Element }>) {
  const { top } = useSafeAreaInsets()
  const { t } = useTranslation()
  const { push, canGoBack, back } = useRouter()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const isSignedIn = appStore?.user?.is_signed_in

  const navigateToLogin = useCallback(() => push('/sign-in'), [push])
  const navigateToSignUp = useCallback(() => push('/sign-up'), [push])

  const height = 60 + top
  return (
    <View
      style={[
        { height, paddingTop: top },
        jsStyles.appHeader,
        Platform.select({ default: {}, web: { display: 'flex' } }),
      ]}
    >
      {canGoBack() && (
        <Pressable onPress={back}>
          <Box
            p={2}
            borderRadius={60}
            style={{
              backgroundColor: "white", // aqui themecolor
            }}
          >
            <Icon name="arrow-left-s-line" size={20} />
          </Box>
        </Pressable>
      )}
      {!isSignedIn && (
        <View style={jsStyles.rowContainer}>
          <Button onPress={navigateToLogin}>{t('landing_screen.login_cta')}</Button>
          <Spacer x="4" />
          <Button onPress={navigateToSignUp}>{t('landing_screen.sign_up')}</Button>
        </View>
      )}
      {tools && <Box p={0}>{tools}</Box>}
    </View>
  )
}

const jsStyles = StyleSheet.create({
  appHeader: {
    alignItems: 'center',
    borderBottomColor: '#000000', // aqui themecolor
    borderBottomWidth: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    width: '100%',
    zIndex: 10,
  },
  logoWide: { height: 60, width: 150 },
  rowContainer: {
    flexDirection: 'row',
  },
})
