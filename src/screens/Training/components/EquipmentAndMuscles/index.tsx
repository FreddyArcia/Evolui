import { Box, Text, switchColor } from '@Evolui/design-system'
import { Equipment } from './Equipment'
import { Muscles } from './Muscles'
import { TrainingData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'

export const EquipmentAndMuscles = (data: TrainingData) => {
  const { colorScheme } = useColorScheme()

  return (
    <Box
      px={16}
      width={'100%'}
      style={{
        gap: 32,
        backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
      }}
    >
      <Box width={'100%'} style={{ gap: 8 }}>
        <Text.H4Bold>Músculos</Text.H4Bold>
        <Muscles {...data} />
      </Box>

      <Box width={'100%'} style={{ gap: 8 }}>
        <Text.H4Bold>Equipamentos</Text.H4Bold>
        <Equipment {...data} />
      </Box>

    </Box>
  )
}
