import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView } from '@Evolui/components'
import { Box, Spacer, switchColor } from '@Evolui/design-system'
import { useSafeAreaInsets, useScreenOptions } from '@Evolui/hooks'
import React from 'react'
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native'

export const StandardView = ({
  style,
  children,
  cta,
  topColor,
}: {
  style?: StyleProp<ViewStyle>
  children?: React.ReactNode
  cta?: React.ReactNode
  topColor?: Color
}) => {
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  return (
    <View style={style}>
      <Box style={styles(colorScheme, topColor).TrainingScreen}>
        <Spacer y={top} />
      </Box>
      <KeyboardAwareScrollView>
        <Box>{children}</Box>
      </KeyboardAwareScrollView>
      <Box style={styles(colorScheme, topColor).FloatingBtn} bottom={10} p={2}>
        {cta}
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
    },
  })
