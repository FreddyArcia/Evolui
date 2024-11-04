import { darkLogoFull, lightLogoFull } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { Image, Platform, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { switchColor } from '@Evolui/design-system'

export function AppHeader() {
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()

  const jsStyles = StyleSheet.create({
    appHeader: {
      alignItems: 'center',
      borderBottomColor: '#00ff90',
      borderBottomWidth: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      paddingHorizontal: 16,
      width: '100%',
      zIndex: 10,
    },
    logoWide: { height: 60, width: 150 },
  })
  const height = 60 + top
  return (
    <View
      style={[
        { height, paddingTop: top },
        jsStyles.appHeader,
        Platform.select({ default: { display: 'none' }, web: { display: 'flex' } }),
      ]}
    >
      <Image
        resizeMethod="resize"
        resizeMode="contain"
        source={colorScheme === 'light' ? lightLogoFull : darkLogoFull}
        style={jsStyles.logoWide}
      />
    </View>
  )
}

