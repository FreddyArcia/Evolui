import { Box, Button, Icon, switchColor, Text, useBottomSheet } from '@Evolui/design-system'
import { Image, Pressable } from 'react-native'
import { testImg } from '@Evolui/constants'
import { TrainingData } from '@Evolui/api/training/typeV2'
import { useColorScheme } from '@Evolui/contexts'
import { useCallback } from 'react'
import { router } from 'expo-router'
export const Hero = (data: TrainingData) => {
  const { colorScheme } = useColorScheme()

  const navigateToCalendar = useCallback(() => {
    router.navigate({
      pathname: 'training/training-calendar',
    })
  }, [])

  return (
    <Box
      justifyContent="center"
      alignItems="center"
      width={'100%'}
      height={300}
      style={{ overflow: 'hidden', marginTop: -60 }}
    >
      <Image
        resizeMethod="resize"
        resizeMode="cover"
        source={{ uri: data?.image } ?? testImg}
        style={{ width: '100%', height: '100%' }}
      />
      <Box
        flexDirection="row"
        style={{ gap: 16 }}
        position="absolute"
        bottom={0}
        p={16}
        width={'100%'}
        justifyContent="flex-end"
      >
        <Pressable onPress={()=>{}}>
          <Box
            p={8}
            borderRadius={60}
            style={{
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            }}
          >
            <Icon
              name="heart-line"
              size={20}
              color={switchColor(colorScheme, 'btn_secondary_text')}
            />
          </Box>
        </Pressable>

        <Pressable onPress={navigateToCalendar}>
          <Box
            p={8}
            borderRadius={60}
            style={{
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            }}
          >
            <Icon
              name="calendar-line"
              size={20}
              color={switchColor(colorScheme, 'btn_secondary_text')}
            />
          </Box>
        </Pressable>
      </Box>
    </Box>
  )
}
