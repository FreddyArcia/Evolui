import { useColorScheme } from '@Evolui/contexts'
import { TabViewData } from '../type'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { Dimensions } from 'react-native'
import { useEffect } from 'react'
import { Box } from '@Evolui/design-system'

export const TabViewBody = ({ step, data }: { step: number; data: Array<TabViewData> }) => {
  const { colorScheme } = useColorScheme()
  const translateX = useSharedValue(-Dimensions.get('window').width * step)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  useEffect(() => {
    translateX.value = withSpring(-Dimensions.get('window').width * step, {
      stiffness: 200, // Controla la rigidez
      damping: 20,
      mass: 0.7,
      overshootClamping: false, // Controla si debe rebotar o no
      restDisplacementThreshold: 0.01,
      restSpeedThreshold: 0.01,
    })
  }, [step])

  return (
    <Animated.View
      style={[
        { flexDirection: 'row', width: Dimensions.get('window').width * data.length },
        animatedStyle,
      ]}
    >
      {data.map((item, index) => (
        <Box key={index} style={{ width: Dimensions.get('window').width }}>
          {item.content}
        </Box>
      ))}
    </Animated.View>
  )
}
