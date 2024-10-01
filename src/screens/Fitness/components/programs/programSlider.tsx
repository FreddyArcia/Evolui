import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { Box, Text, switchColor } from '@Evolui/design-system'
import React, { useEffect } from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { ProgramItem } from './programItem'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export const ProgramSlider = ({ data }: { data: Array<ProgramPopulate> }) => {
  const { colorScheme } = useColorScheme()
  const baseSize = 320
  const gapSize = 0
  const moveSize = baseSize + gapSize

  if(!data) {
    return;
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
      <KeyboardAwareScroll horizontal snapToAlignment="center" snapToOffsets={snapToOffsets()}>
        <Box style={{ gap: gapSize }} width={'100%'} flexDirection="row" pb={16} px={16}>
          {data?.map((item: any, index: any) => {
            return (
              <Box key={index + 1} p={8} style={{width: baseSize}}>
                <ProgramItem data={item} />
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
