import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView } from '@Evolui/components'
import { Absolute, Box, Spacer, switchColor } from '@Evolui/design-system'
import { useSafeAreaInsets, useScreenOptions } from '@Evolui/hooks'
import React from 'react'
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native'

export const StandardView = ({
  style,
  children,
  cta,
  topColor,
  hookTop,
}: {
  style?: StyleProp<ViewStyle>
  children?: React.ReactNode
  cta?: React.ReactNode
  hookTop?: React.ReactNode
  topColor?: Color
}) => {
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  return (
    <View style={style}>
      <Box zIndex={3} style={styles(colorScheme, topColor).TrainingScreen}>
        <Spacer y={top} />
      </Box>
      {hookTop && <Absolute top={top} left={0} zIndex={2} width={'100%'}>{hookTop}</Absolute>}
      <KeyboardAwareScrollView>
        <Box zIndex={1}>{children}</Box>
      </KeyboardAwareScrollView>
      <Box zIndex={3} style={styles(colorScheme, topColor).FloatingBtn} bottom={10} p={2}>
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
