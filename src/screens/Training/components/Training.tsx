import { TrainingData } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { Accordion } from './Accordion'

export const Training = (data: TrainingData) => {
  return (
    <Box py={8} width={'100%'} style={{ gap: 16 }}>
      <Box style={{ gap: 8 }}  px={6}>
        <Text.H5Bold>Treino</Text.H5Bold>
      </Box>
      <Box>
        <Accordion {...data.warm_ups} />
      </Box>
    </Box>
  )
}
