import React, { useEffect, useState } from 'react'
import { View, StyleSheet, Animated } from 'react-native'
import Svg, { Rect } from 'react-native-svg'

const LineProgress = ({
  strokeWidth,
  progressColor,
  backgroundColor,
  borderRadius,
  currentValue,
  maxValue,
}: {
  strokeWidth: number
  progressColor: string
  backgroundColor: string
  borderRadius: number
  currentValue: number
  maxValue: number
}) => {
  const [progress, setProgress] = useState(new Animated.Value(0))

  useEffect(() => {
    if (currentValue && maxValue) {
      const progressValue = (currentValue / maxValue) * 100
      Animated.timing(progress, {
        toValue: progressValue,
        duration: 1000,
        useNativeDriver: false,
      }).start()
    }
  }, [currentValue, maxValue])

  const widthInterpolate = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  })

  return (
    <View style={[styles.container, { backgroundColor: backgroundColor, borderRadius: borderRadius}]}>
      <Svg height={strokeWidth} width={'100%'}>
        <AnimatedRect
          x="0"
          y="0"
          height={strokeWidth}
          fill={progressColor}
          width={widthInterpolate}
          rx={borderRadius}
          ry={borderRadius}
        />
      </Svg>
    </View>
  )
}

const AnimatedRect = Animated.createAnimatedComponent(Rect)

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default LineProgress
