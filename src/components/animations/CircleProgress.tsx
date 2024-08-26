import React, { useEffect, useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'

const SemiCircleProgress = ({
  size,
  strokeWidth,
  progressColor,
  backgroundColor,
  currentValue,
  maxValue,
  duration,
}: {
  size: number
  strokeWidth: number
  progressColor: string
  backgroundColor: string
  currentValue: number
  maxValue: number
  duration?: number
}) => {
  const [currentFill, setCurrentFill] = useState(0)
  const semiCircleSize = size

  useEffect(() => {
    if (currentValue && maxValue) {
      const progress = (currentValue) / maxValue
      setCurrentFill(progress * 100)
    }
  }, [currentValue, maxValue])

  return (
    <View style={styles.container}>
      <AnimatedCircularProgress
        easing={(linear)=>linear}
        size={semiCircleSize}
        width={strokeWidth}
        fill={currentFill}
        tintColor={progressColor}
        backgroundColor={backgroundColor}
        rotation={0}
        lineCap="round"
        style={styles.progress}
        duration={duration ?? 600}
      />
    </View>
  )
}

export default SemiCircleProgress

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
  },
  progress: {
    width: '100%',
    height: '100%',
  },
})
