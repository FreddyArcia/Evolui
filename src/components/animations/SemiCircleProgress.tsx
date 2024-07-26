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
}: {
  size: number
  strokeWidth: number
  progressColor: string
  backgroundColor: string
  currentValue: number
  maxValue: number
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
        size={semiCircleSize}
        width={strokeWidth}
        fill={currentFill}
        tintColor={progressColor}
        backgroundColor={backgroundColor}
        arcSweepAngle={180}
        rotation={-90}
        lineCap="round"
        style={styles.progress}
        duration={1000} // Duración de la animación en milisegundos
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
