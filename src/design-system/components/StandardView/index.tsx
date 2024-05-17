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
}: {
  style?: StyleProp<ViewStyle>
  children?: React.ReactNode
  cta?: React.ReactNode
}) => {
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  return (
    <View style={style}>
      <Box style={colorScheme === 'light' ? styles.TrainingScreenLight : styles.TrainingScreenDark}>
        <Spacer y={top} />
      </Box>
      <KeyboardAwareScrollView>
        <Box>{children}</Box>
      </KeyboardAwareScrollView>
      <Box style={styles.FloatingBtn} bottom={10} p={2}>
        {cta}
      </Box>
    </View>
  )
}

const styles = StyleSheet.create({
  TrainingScreenLight: {
    width: '100%',
    position: 'absolute',
    top: 0,
    backgroundColor: switchColor('light', 'body_primary_bg'),
    zIndex: 2,
  },
  TrainingScreenDark: {
    width: '100%',
    position: 'absolute',
    top: 0,
    backgroundColor: switchColor('dark', 'body_primary_bg'),
    zIndex: 2,
  },
  FloatingBtn: {
    position: 'absolute',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
})
