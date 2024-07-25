import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView } from '@Evolui/components'
import { Absolute, Box, GradientBox, Spacer, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useSafeAreaInsets, useScreenOptions } from '@Evolui/hooks'
import React from 'react'
import { View, Dimensions, KeyboardAvoidingView, Platform } from 'react-native'
import { BottomBar } from '@Evolui/navigation/tabNavigator/components'
import { styles } from './styles'
import { StandardViewProps } from './type'

export const StandardView = ({
  style,
  children,
  cta,
  topColor,
  hookTop,
  withBottomBar,
  useFlatList = false,
}: StandardViewProps) => {
  const { height } = Dimensions.get('window')
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  const content = <Box zIndex={1}>{children}</Box>

  return (
    <View style={[style, { minHeight: withBottomBar ? height - 50 : height}]}>
      <Box zIndex={3} style={styles(colorScheme, topColor).TrainingScreen}>
        <Spacer y={top} />
      </Box>
      {hookTop && (
        <Absolute top={top} left={0} zIndex={2} width={'100%'}>
          {hookTop}
        </Absolute>
      )}
      {useFlatList ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        <KeyboardAwareScrollView>{content}</KeyboardAwareScrollView>
      )}
      <Box zIndex={3} style={styles(colorScheme, topColor).FloatingBtn} bottom={0}>
        <Box style={{ paddingBottom: withBottomBar ? 0 : height - (height - 50), width: '100%' }}>{cta}</Box>
        {withBottomBar && <BottomBar visible={true} />}
      </Box>
      <Absolute zIndex={0} bottom={0} left={0} height={height - (height - 50)} width={'100%'}>
          <GradientBox
            height={'100%'}
            width={'100%'}
            colors={[
              addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
              addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg')),
            ]}
          />
      </Absolute>
    </View>
  )
}
