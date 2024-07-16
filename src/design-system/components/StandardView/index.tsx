import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView } from '@Evolui/components'
import { Absolute, Box, Spacer } from '@Evolui/design-system'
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
  wethBottomBar,
  useFlatList = false,
}: StandardViewProps) => {
  const { height } = Dimensions.get('window')
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  const content = <Box zIndex={1}>{children}</Box>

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
        {cta}
        {wethBottomBar && <BottomBar visible={true} />}
      </Box>
    </View>
  )
}
