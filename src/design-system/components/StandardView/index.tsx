import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView } from '@Evolui/components'
import {
  Absolute,
  Box,
  GradientBox,
  Spacer,
  addAlphaToColor,
  switchColor,
} from '@Evolui/design-system'
import { useSafeAreaInsets, useScreenOptions } from '@Evolui/hooks'
import React from 'react'
import {
  View,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  RefreshControl,
} from 'react-native'
import { BottomBar } from '@Evolui/navigation/tabNavigator/components'
import { styles } from './styles'
import { StandardViewProps } from './type'

export const StandardView = ({
  style,
  children,
  cta,
  topColor,
  hookTop,
  withBottomBar = false,
  useFlatList = false,
  lightBox,
  hookBottom,
  refreshing,
  onRefresh,
}: Partial<StandardViewProps>) => {
  const { height } = Dimensions.get('window')
  const { colorScheme } = useColorScheme()
  const { top } = useSafeAreaInsets()
  useScreenOptions({ title: 'Training', headerShown: false })

  const content = <Box zIndex={1}>{children}</Box>

  const OnRefreshBuildNode = ({ children }: { children: React.JSX.Element }): React.JSX.Element => {
    if (!!onRefresh) {
      return (
        <ScrollView
          style={[
            style,
            {
              minHeight: withBottomBar ? height - 50 : height,
              height: withBottomBar ? height - 50 : height,
              backgroundColor: switchColor(colorScheme, topColor ?? 'body_primary_bg'),
            },
          ]}
          contentContainerStyle={{ flexGrow: 1 }}
          refreshControl={<RefreshControl refreshing={refreshing!} onRefresh={onRefresh} />}
        >
          {children}
        </ScrollView>
      )
    } else {
      return (
        <KeyboardAwareScrollView style={{ height: '100%' }}>{children}</KeyboardAwareScrollView>
      )
    }
  }

  return (
    <View
      style={[
        style,
        {
          minHeight: height,
          backgroundColor: switchColor(colorScheme, topColor ?? 'body_primary_bg'),
        },
      ]}
    >
      <Box
        zIndex={1}
        style={{
          minHeight: withBottomBar ? height - 50 : height,
          paddingBottom: withBottomBar ? 50 : 0,
          backgroundColor: topColor ?? 'transparent',
        }}
      >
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
          <KeyboardAwareScrollView style={{ height: '100%' }}>{content}</KeyboardAwareScrollView>
        )}
      </Box>
      {withBottomBar ? (
        <Absolute zIndex={3} bottom={0} left={0} width={'100%'}>
          {cta}
          <Spacer y={16} />
          <BottomBar visible={true} />
        </Absolute>
      ) : (
        <Absolute zIndex={3} bottom={0} left={0} width={'100%'}>
          {cta}
          <Spacer y={16} />
        </Absolute>
      )}
      {!!cta || withBottomBar && (
        <Absolute zIndex={2} bottom={-10} left={0} height={height - (height - 50)} width={'100%'}>
          <GradientBox
            height={'100%'}
            width={'100%'}
            colors={[
              addAlphaToColor(
                switchColor(
                  colorScheme,
                  withBottomBar ? 'body_primary_bg' : topColor ?? 'body_primary_bg'
                ),
                withBottomBar ? 90 : 'transparent'
              ),
              addAlphaToColor(
                switchColor(
                  colorScheme,
                  withBottomBar ? 'body_primary_bg' : topColor ?? 'body_primary_bg'
                ),
                withBottomBar ? 90 : 10
              ),
            ]}
          />
        </Absolute>
      )}
      {lightBox}
      {hookBottom}
    </View>
  )
}
