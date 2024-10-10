import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { Box, Text, switchColor } from '@Evolui/design-system'
import React from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingType } from '@Evolui/api/strapi/trainers/type'

export const TrainingTypeSlider = ({ data }: { data: Array<TrainingType> }) => {
  const { colorScheme } = useColorScheme()
  const baseSize = 140
  const gapSize = 16
  const moveSize = baseSize + gapSize

  if (data?.length! === 0) {
    return
  }

  const snapToOffsets = () => {
    if (data) {
      return data?.map((_i: any, index: number) => {
        return moveSize * (index + 1)
      })
    }
    return [moveSize]
  }

  return (
    <Box>
      <Box p={16}>
        <Text.H2Bold>Tipo de treino</Text.H2Bold>
      </Box>
      <KeyboardAwareScroll
        showsHorizontalScrollIndicator={false}
        horizontal
        snapToAlignment="center"
        snapToOffsets={snapToOffsets()}
      >
        <Box style={{ gap: gapSize }} width={'100%'} flexDirection="row" pb={16} px={16}>
          {data?.map((item: TrainingType, index: number) => {
            return (
              <Box
                key={index + 1}
                px={8}
                style={{
                  width: baseSize,
                  backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
                  padding: 4,
                  paddingHorizontal: 8,
                  borderRadius: 16,
                }}
              >
                <Text.Body style={{ textAlign: 'center' }}>{item.Type}</Text.Body>
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
