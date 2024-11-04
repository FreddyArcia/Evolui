import React, { useEffect, useRef } from 'react'
import { View, StyleSheet, Animated, Easing } from 'react-native'
import LottieView from 'lottie-react-native'
import { CircleProgress } from '@Evolui/constants/lotties'

interface CircleProgressLottieProps {
  size: number
  currentValue: number
  maxValue: number
  duration: number // Duración total de la animación en milisegundos
}

const AnimatedLottieView = Animated.createAnimatedComponent(LottieView);

const CircleProgressLottie: React.FC<CircleProgressLottieProps> = ({
  size,
  currentValue,
  maxValue,
  duration,
}) => {
  const animationProgress = useRef(new Animated.Value(0))

  const animationRef = useRef<LottieView>(null)

  useEffect(() => {
    if (animationRef.current) {
      const progress = (currentValue * 900) / maxValue
      animationRef.current.play(0, progress)
    }
  }, [currentValue, maxValue])

  useEffect(() => {
    Animated.timing(animationProgress.current, {
      toValue: 1,
      duration: duration * 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [])
  
  return (
    <View style={[styles.container, { width: size, height: size / 2 }]}>
      <AnimatedLottieView
        ref={animationRef}
        style={styles.animation}
        source={CircleProgress}
        progress={animationProgress.current}
        resizeMode="contain"
        loop={false}
      />
    </View>
  )
}

export default CircleProgressLottie

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  animation: {
    width: '100%',
    height: '100%',
  },
})
