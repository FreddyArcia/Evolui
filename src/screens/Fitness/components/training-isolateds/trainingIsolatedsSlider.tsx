import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { Box } from '@Evolui/design-system'
import React from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingIsolatedsItem } from './trainingIsolatedsItem'
import { Dimensions } from 'react-native'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { WishedTrainingData } from '@Evolui/api/firestore/wished/type'

export const TrainingIsolatedsSlider = ({
  data,
  wishedUuids,
  onCallBack,
}: {
  data: Array<TrainingIsolatedPopulate>
  wishedUuids: Array<WishedTrainingData>
  onCallBack: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const { width } = Dimensions.get('window')
  const baseSize = width / 2.2
  const gapSize = 0
  const moveSize = baseSize + gapSize

  if (!data) {
    return
  }

  const isFavorite = (uuid: string): boolean => {
    return wishedUuids?.some((wished) => wished.training_uuid === uuid) ?? false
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
          {data?.map((item: any, index: any) => {
            return (
              <Box key={index + 1} px={8} style={{ width: baseSize }}>
                <TrainingIsolatedsItem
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
