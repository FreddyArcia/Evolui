import React, { useState, useEffect, Dispatch, SetStateAction } from 'react'
import CircleProgress from '@Evolui/components/animations/CircleProgress'
import { useColorScheme } from '@Evolui/contexts'
import { Absolute, Box, Text, Center, switchColor } from '@Evolui/design-system'
import { Dimensions } from 'react-native'

export const StartCountDown = ({
  setOpenCountDown,
}: {
  setOpenCountDown: Dispatch<SetStateAction<boolean>>
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  const [countDown, setCountDown] = useState(5)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    if (countDown >= 0) {
      const interval = setInterval(() => {
        setProgress((prevProgress) => {
          if (prevProgress < 5000) {
            return prevProgress + 80 // Adjust this value to control the speed of increment
          } else {
            clearInterval(interval)
            return 5000
          }
        })
      }, 50) // Adjust this value to control the frequency of increment

      const timer = setTimeout(() => {
        clearInterval(interval)
        setCountDown(countDown - 1)
      }, 1000)

      return () => {
        clearTimeout(timer)
        clearInterval(interval)
      }
    } else {
      setOpenCountDown(false)
    }
  }, [countDown])


  return (
    <Absolute
      zIndex={9}
      top={0}
      left={0}
      width={'100%'}
      height={height}
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Center height={'100%'} style={{ gap: 24 }}>
        <Box width={230} height={230}>
          <CircleProgress
            currentValue={100}
            maxValue={100}
            duration={5000}
            size={230}
            strokeWidth={12}
            progressColor="#3479F6"
            backgroundColor="#ffffff"
          />
          <Absolute width={'100%'} height={'100%'}>
            <Center height={'100%'}>
              <Text.H1Bold style={{ color: '#3479F6' }}>{countDown}</Text.H1Bold>
            </Center>
          </Absolute>
        </Box>
        <Text.H2Bold>{countDown > 0 ? `Prepara-te!` : '¡Listo!'}</Text.H2Bold>
      </Center>
    </Absolute>
  )
}
