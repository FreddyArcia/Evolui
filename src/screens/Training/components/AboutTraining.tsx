import { TrainingData } from '@Evolui/api/training/typeV2'
import { Box, Text } from '@Evolui/design-system'

export const AboutTraining = (data: TrainingData) => {
  return (
    <Box width={'100%'} style={{ gap: 4 }} px={20} py={24}>
      <Text.H5Bold>Sobre</Text.H5Bold>
      <Text.Body>{data?.description}</Text.Body>
    </Box>
  )
}
