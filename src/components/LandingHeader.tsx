import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Pressable, Row, switchColor } from '@Evolui/design-system'
import { useCallback, useTranslation } from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useRouter } from 'expo-router'
import { useAtom } from 'jotai'
import { StyleSheet, Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export function LandingHeader({
  isHome,
  tools,
  leftTools,
  title,
  customCallBack,
  bkIcon = true,
}: Readonly<{
  tools?: JSX.Element
  leftTools?: JSX.Element
  title?: JSX.Element
  isHome?: boolean
  bkIcon?: boolean
  customCallBack?: () => void
}>) {
  const { top } = useSafeAreaInsets()
  const { t } = useTranslation()
  const { push, canGoBack, back } = useRouter()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { colorScheme } = useColorScheme()

  const isSignedIn = appStore?.user?.is_signed_in

  const navigateToLogin = useCallback(() => push('/sign-in'), [push])
  const navigateToSignUp = useCallback(() => push('/sign-up'), [push])

  const height = 60 + top
  return (
    <View
      style={[
        {
          height,
          paddingTop: top + 10,
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
        },
        jsStyles.appHeader,
        Platform.select({ default: {}, web: { display: 'flex' } }),
      ]}
    >
      <Row alignItems="center" justifyContent="space-between" style={{width: '100%'}}>
        {leftTools ? (
          <Column p={0} minW={40} minH={30}>
            {leftTools}
          </Column>
        ) : (
          <Column>
            {canGoBack() && !isHome && (
              <Pressable onPress={() => (customCallBack ? customCallBack() : back())}>
                <Box
                  p={8}
                  borderRadius={60}
                  backgroundColor={
                    bkIcon ? switchColor(colorScheme, 'btn_secondary_bg') : undefined
                  }
                >
                  <Icon
                    name="arrow-left-s-line"
                    size={24}
                    color={switchColor(colorScheme, 'btn_secondary_text')}
                  />
                </Box>
              </Pressable>
            )}
          </Column>
        )}
        {title && (
          <Column flex={1} p={0} alignItems="center">
            {title}
          </Column>
        )}
        <Column p={0} minW={40} minH={30}>
          {tools}
        </Column>
      </Row>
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
