import React, { useRef, useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import LottieView from 'lottie-react-native'
import { waterCupAnimation } from '@Evolui/constants/lotties'

const WaterConsumptionProgress = ({
  currentValue,
  maxValue,
}: {
  currentValue: number
  maxValue: number
}) => {
  const animationRef = useRef<LottieView>(null)

  useEffect(() => {
    if (animationRef.current) {
      const progress = currentValue * 1.6 / maxValue
      animationRef.current.play(0, progress * 100)
    }
  }, [currentValue, maxValue])

  return (
    <View style={styles.container}>
      <LottieView
        ref={animationRef}
        speed={5}
        source={waterCupAnimation}
        loop={false}
        style={styles.animation}
      />
    </View>
  )
}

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

export default WaterConsumptionProgress
