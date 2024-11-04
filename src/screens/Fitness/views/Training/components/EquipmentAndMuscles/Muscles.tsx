import { Box, Text, switchColor } from '@Evolui/design-system'
import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { MusclesT, TrainingData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'
import { MusclesCollection, MusclesData } from '@Evolui/api/strapi/training-isolateds/type'

export const Muscles = (musclesData: MusclesCollection) => {
  const { colorScheme } = useColorScheme()
  const baseSize = 140
  const gapSize = 16
  const moveSize = baseSize + gapSize

  const snapToOffsets = () => {
    if (musclesData?.data) {
      return musclesData?.data?.map((_i, index) => {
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
        <Box style={{ gap: gapSize }} width={'100%'} flexDirection="row" px={16}>
          {musclesData?.data?.map((muscle: MusclesData) => {
            return (
              <Box
                width={baseSize}
                key={muscle.id}
                style={{
                  minHeight: 32,
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderRadius: 24,
                  backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
                  paddingHorizontal: 20,
                  paddingVertical: 4,
                }}
              >
                <Text.Body style={{ textAlign: 'center', width: '100%' }} textAlign="center">
                  {muscle.attributes.name}
                </Text.Body>
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
