import React, { useState, useEffect, Dispatch, SetStateAction } from 'react'
import CircleProgress from '@Evolui/components/animations/CircleProgress'
import { useColorScheme } from '@Evolui/contexts'
import { Absolute, Box, Text, Center, switchColor } from '@Evolui/design-system'
import { Dimensions, Pressable } from 'react-native'

export const StartCountDown = ({
  setOpenCountDown,
}: {
  setOpenCountDown: Dispatch<SetStateAction<boolean>>
}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  const [countDown, setCountDown] = useState(3)

  useEffect(() => {
    if (countDown >= 0) {
      const timer = setTimeout(() => {
        setCountDown(countDown - 1)
      }, 999)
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
            currentValue={100}
            maxValue={100}
            duration={3010}
            size={230}
            strokeWidth={12}
            progressColor="#3479F6"
            backgroundColor="#ffffff"
          />
          <Absolute width={'100%'} height={'100%'}>
            <Center height={'100%'}>
              <Text.H1Bold style={{ color: switchColor(colorScheme, 'brand_primary_color') }}>{countDown}</Text.H1Bold>
            </Center>
          </Absolute>
        </Box>
        <Text.H2Bold>{countDown > 0 ? `Prepara-te!` : 'Go!'}</Text.H2Bold>
      </Center>
      <Absolute bottom={50} width={'full'} alignItems='center'>
        <Pressable onPress={()=>setOpenCountDown(false)}>
          <Text.Body style={{color: '#AFABA4'}}>Saltar</Text.Body>
        </Pressable>
      </Absolute>
    </Absolute>
  )
}
