import { Box, Text, switchColor } from '@Evolui/design-system'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { EquipmentT, TrainingData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'
import { EquipmentCollection, EquipmentData } from '@Evolui/api/strapi/training-isolateds/type'

export const Equipment = (equipmentData: EquipmentCollection) => {
  const { colorScheme } = useColorScheme()
  const baseSize = 115
  const gapSize = 24
  const moveSize = baseSize + gapSize

  const snapToOffsets = () => {
    if (equipmentData?.data) {
      return equipmentData?.data?.map((_i, index) => {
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
          {equipmentData?.data?.map((equipment: EquipmentData, index: number) => {
            const equipment_image = equipment.attributes.image.data?.attributes.url
            return (
              <Box
                key={equipment.id}
                width={baseSize}
                style={{
                  backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
                  borderRadius: 12,
                  padding: 12,
                  gap: 8,
                }}
              >
                <Box height={80} width={'100%'} overflow="hidden">
                  <Image
                    resizeMethod="resize"
                    resizeMode="cover"
                    source={equipment_image ? { uri: equipment_image } : testImg}
                    style={{ width: '100%', height: '100%' }}
                  />
                </Box>
                <Box>
                  <Text.Caption lineHeight="xs" textAlign="center">
                    {equipment.attributes.title}
                  </Text.Caption>
                </Box>
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
