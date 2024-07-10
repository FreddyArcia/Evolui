import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView } from '@Evolui/components'
import { Absolute, Box, Spacer, switchColor } from '@Evolui/design-system'
import { useSafeAreaInsets, useScreenOptions } from '@Evolui/hooks'
import React from 'react'
import { View, StyleSheet, StyleProp, ViewStyle, Dimensions } from 'react-native'
import { BottomBar } from '@Evolui/navigation/tabNavigator/components'

export const StandardView = ({
  style,
  children,
  cta,
  topColor,
  hookTop,
  wethBottomBar
}: {
  style?: StyleProp<ViewStyle>
  children?: React.ReactNode
  cta?: React.ReactNode
  hookTop?: React.ReactNode
  topColor?: Color
  wethBottomBar?: boolean
}) => {
  const { height } = Dimensions.get('window');
  const { colorScheme } = useColorScheme()
  const { top, bottom } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  return (
    <View style={[style, { minHeight: height * 0.94 }]}>
      <Box zIndex={3} style={styles(colorScheme, topColor).TrainingScreen}>
        <Spacer y={top} />
      </Box>
      {hookTop && (
        <Absolute top={top} left={0} zIndex={2} width={'100%'}>
          {hookTop}
        </Absolute>
      )}
      <KeyboardAwareScrollView>
        <Box zIndex={1}>{children}</Box>
      </KeyboardAwareScrollView>
      <Box zIndex={3} style={styles(colorScheme, topColor).FloatingBtn} bottom={0}>
        {cta}
        {wethBottomBar && <BottomBar visible={true} />}
      </Box>
    </View>
  )
}

const styles = (colorScheme: 'light' | 'dark', topColor?: Color) =>
  StyleSheet.create({
    TrainingScreen: {
      width: '100%',
      position: 'absolute',
      top: 0,
      backgroundColor: switchColor(colorScheme, topColor ?? 'body_primary_bg'),
      zIndex: 2,
    },
    FloatingBtn: {
      position: 'absolute',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
    },
  })
