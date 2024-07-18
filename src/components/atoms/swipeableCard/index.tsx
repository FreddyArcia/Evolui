import React, { useEffect, useState } from 'react'
import { LayoutChangeEvent, StyleSheet, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  useDerivedValue,
  withSpring,
  runOnJS,
} from 'react-native-reanimated'
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler'
import { styles as externalStyles } from './styles'
import { useColorScheme } from '@Evolui/contexts'
import { RenderRightActions } from './components/renderRightActions'
import { Absolute } from '@Evolui/design-system'

const SIZE = 80

interface SwipeableCardProps {
  children: React.ReactNode
  onRightAction?: () => void
  onClose?: () => void
  isOpenSignal?: boolean
}
export const SwipeableCard = ({
  children,
  onRightAction,
  onClose,
  isOpenSignal,
}: SwipeableCardProps) => {
  const { colorScheme } = useColorScheme()
  const offset = useSharedValue<number>(0)
  const width = useSharedValue<number>(0)
  const isOpen = useSharedValue<boolean>(false)
  const actionWidth = useDerivedValue(() => Math.min(Math.abs(offset.value), SIZE * 20), [offset])
  const damping = 1000
  const stiffness = 2000

  useEffect(() => {
    if (!isOpenSignal && isOpen.value) {
      offset.value = withSpring(0, { damping: damping, stiffness: stiffness })
      isOpen.value = false
    }
  }, [isOpenSignal])

  const onLayout = (event: LayoutChangeEvent) => {
    width.value = event.nativeEvent.layout.width
  }

  const pan = Gesture.Pan()
    .onChange((event) => {
      if (offset.value + event.changeX <= 0) {
        offset.value += event.changeX / 2
        // if (!isOpen.value && event.changeX < -1 && onClose) {
        //   runOnJS(onClose)()
        // }
      }
    })
    .onEnd((event) => {
      const velocity = event.velocityX
      const options = { damping: damping, stiffness: stiffness, velocity }
      if (offset.value <= -2 * SIZE && isOpen.value) {
        if (onRightAction) {
          runOnJS(onRightAction)()
        }
      }
      if (isOpen.value) {
        if (offset.value > -SIZE + 1) {
          offset.value = withSpring(0, options)
          isOpen.value = false
        } else {
          offset.value = withSpring(-SIZE, options)
        }
      } else {
        if (offset.value < -1) {
          offset.value = withSpring(-SIZE, options)
          isOpen.value = true
          if (onClose) runOnJS(onClose)()
        } else {
          offset.value = withSpring(0, options)
        }
      }
    })
  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }))

  return (
    <GestureHandlerRootView style={externalStyles(colorScheme).container}>
      <View onLayout={onLayout} style={externalStyles(colorScheme).wrapper}>
        <GestureDetector gesture={pan}>
          <Animated.View style={[externalStyles(colorScheme).box, animatedStyles]}>
            <View style={externalStyles(colorScheme).card}>{children}</View>
          </Animated.View>
        </GestureDetector>
      </View>
      <Absolute right={0} zIndex={-1}>
        <RenderRightActions actionWidth={actionWidth} onRightAction={onRightAction} />
      </Absolute>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({})
