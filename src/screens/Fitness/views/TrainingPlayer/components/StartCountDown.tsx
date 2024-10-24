import React, { useState, useEffect, Dispatch, SetStateAction } from 'react'
import CircleProgress from '@Evolui/components/animations/CircleProgress'
import { useColorScheme } from '@Evolui/contexts'
import { Absolute, Box, Text, Center, switchColor } from '@Evolui/design-system'
import { Dimensions, Pressable } from 'react-native'
import { Audio } from 'expo-av'

export const StartCountDown = ({
  setOpenCountDown,
}: {
  setOpenCountDown: Dispatch<SetStateAction<boolean>>
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  const startCountDown = 3
  const [countDown, setCountDown] = useState(startCountDown)
  const [progressValue, setProgressValue] = useState(0.00000000001)
  const [sound, setSound] = useState<Audio.Sound | null>(null)

  useEffect(() => {
    const loadSound = async () => {
      const { sound } = await Audio.Sound.createAsync(
        require('../../../../../../assets/sounds/countDown.mp3')
      )
      setSound(sound)
    }
    loadSound()

    return () => {
      if (sound) {
        sound.unloadAsync()
      }
    }
  }, [])

  useEffect(() => {
    if (countDown >= 0) {
      if (countDown <= 3 && sound) {
        sound.replayAsync()
      }
      const timer = setTimeout(() => {
        setProgressValue(progressValue + 1)
        setCountDown(countDown - 1)
      }, 1000)
      return () => {
        clearTimeout(timer)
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
            currentValue={1}
            maxValue={1}
            duration={startCountDown * 990}
            size={230}
            strokeWidth={12}
            progressColor="#3479F6"
            backgroundColor="#ffffff"
          />
          <Absolute width={'100%'} height={'100%'}>
            <Center height={'100%'}>
              <Text.H1Bold
                style={{
                  fontSize: 58,
                  lineHeight: 80,
                  color: switchColor(colorScheme, 'brand_primary_color'),
                }}
              >
                {countDown > 0 ? countDown : 0}
              </Text.H1Bold>
            </Center>
          </Absolute>
        </Box>
        <Text.H2Bold>{countDown > 0 ? `Prepara-te!` : 'Go!'}</Text.H2Bold>
      </Center>
      <Absolute bottom={50} width={'full'} alignItems="center">
        <Pressable
          onPress={() => {
            setOpenCountDown(false)
          }}
        >
          <Text.Body style={{ color: '#AFABA4' }}>Saltar</Text.Body>
        </Pressable>
      </Absolute>
    </Absolute>
  )
}
