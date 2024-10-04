import { Box, Icon, Spacer, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { TrainingData } from '@Evolui/api/training/type'
import { useMemo } from 'react'
import { useColorScheme } from '@Evolui/contexts'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export const Headline = (data: ProgramPopulate) => {
  const { colorScheme } = useColorScheme()
  const { attributes } = data
  const { Name } = attributes

  return (
    <Box px={16} pt={24} width={'100%'} style={{ gap: 4 }}>
        <Text.H2Bold>{Name}</Text.H2Bold>
        <Text.Body>Trainer Name</Text.Body>      
    </Box>
  )
}
