import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { Box } from '@Evolui/design-system'
import React from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { TrainerItem } from './trainerItem'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'

export const TrainerSlider = ({ data }: { data: Array<TrainerPopulate> }) => {
  const { colorScheme } = useColorScheme()
  const baseSize = 88
  const gapSize = 16
  const moveSize = baseSize + gapSize

  if (!data) {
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
      <KeyboardAwareScroll
        showsHorizontalScrollIndicator={false}
        horizontal
        snapToAlignment="center"
        snapToOffsets={snapToOffsets()}
      >
        <Box style={{ gap: gapSize }} width={'100%'} flexDirection="row" pb={16} px={0}>
          {data?.map((item: TrainerPopulate, index: any) => {
            if (!item.attributes.IsActive) return
            return (
              <Box key={index + 1} px={8} style={{ width: baseSize }}>
                <TrainerItem data={item} />
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
