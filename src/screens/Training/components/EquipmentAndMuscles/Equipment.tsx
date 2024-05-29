import { Box, Text } from '@Evolui/design-system'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { EquipmentT, TrainingData } from '@Evolui/api/training/typeV2'

export const Equipment = (data: TrainingData) => {

  return (
    <Box>
      <KeyboardAwareScroll horizontal snapToAlignment="center" snapToOffsets={[132, 264, 396, 528]}>
        <Box style={{ gap: 32 }} width={'100%'} flexDirection="row" pb={16} px={20}>
          {data?.equipments.map((equipment: EquipmentT, index: number) => {
            const equipment_image = { uri: equipment.image } ?? testImg
            return (
              <Box key={equipment.id} style={{ gap: 8 }} width={100}>
                <Box height={98} width={'100%'} borderRadius={50} overflow="hidden">
                  <Image
                    resizeMethod="resize"
                    resizeMode="cover"
                    source={equipment_image}
                    style={{ width: '100%', height: '100%' }}
                  />
                </Box>
                <Box>
                  <Text.Body lineHeight="sm" textAlign="center">
                    {equipment.title}
                  </Text.Body>
                </Box>
              </Box>
            )
          })}
        </Box>
      </KeyboardAwareScroll>
    </Box>
  )
}
