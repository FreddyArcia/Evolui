import { TrainingData } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'

export const AboutTraining = (data: TrainingData) => {
  return (
    <Box width={'100%'} style={{ gap: 4 }} px={16}>
      <Text.H4Bold>Sobre</Text.H4Bold>
      <Text.Body>{data?.description}</Text.Body>
    </Box>
  )
}
