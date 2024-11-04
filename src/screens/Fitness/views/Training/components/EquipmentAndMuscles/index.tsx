import { Box, Text, switchColor } from '@Evolui/design-system'
import { Equipment } from './Equipment'
import { Muscles } from './Muscles'
import { TrainingData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useEffect } from 'react'

export const EquipmentAndMuscles = ({ data }: { data: TrainingIsolatedPopulate }) => {
  const { colorScheme } = useColorScheme()


  if (!data.attributes) {
    return
  }

  return (
    <Box
      width={'100%'}
      style={{
        gap: 32,
        backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
      }}
    >
      {data.attributes.muscles.data && (
        <Box width={'100%'} style={{ gap: 8 }}>
          <Box px={16}>
            <Text.H4Bold>Músculos</Text.H4Bold>
          </Box>
          <Muscles {...data.attributes.muscles} />
        </Box>
      )}
      {data.attributes.equipment.data && (
        <Box width={'100%'} style={{ gap: 8 }}>
          <Box px={16}>
            <Text.H4Bold>Equipamentos</Text.H4Bold>
          </Box>
          <Equipment {...data.attributes.equipment} />
        </Box>
      )}
    </Box>
  )
}
