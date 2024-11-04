import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { Box } from '@Evolui/design-system'
import React from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { ProgramItem } from './programItem'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { Dimensions } from 'react-native'
import { WishedProgramData } from '@Evolui/api/firestore/wished/type'

export const ProgramSlider = ({
  data,
  wishedUuids,
  onCallBack,
}: {
  data: Array<ProgramPopulate>
  wishedUuids: Array<WishedProgramData>
  onCallBack: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const { width } = Dimensions.get('window')
  const baseSize = width - 48
  const gapSize = 0
  const moveSize = baseSize + gapSize

  if (!data) {
    return
  }

  const isFavorite = (uuid: string): boolean => {
    return wishedUuids?.some((wished) => wished.program_uuid === uuid) ?? false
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
        <Box style={{ gap: gapSize }} width={'100%'} flexDirection="row" pb={16} px={8}>
          {data?.map((item: ProgramPopulate, index: number) => {
            return (
              <Box key={index + 1} px={8} style={{ width: baseSize }}>
                <ProgramItem
                  data={item}
                  isFavorite={isFavorite(item.attributes.uuid)}
                  onCallBack={onCallBack}
                />
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
