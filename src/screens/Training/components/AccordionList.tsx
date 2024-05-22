import { TrainingStageType } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { Accordion } from './Accordion'

export const AccordionList = ({ data, title }: { data: TrainingStageType[]; title: string }) => {
  return (
    <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
      <Box style={{ gap: 8 }}>
        <Text.H5Bold>{title}</Text.H5Bold>
      </Box>
      <Box>
        <Accordion data={data} />
      </Box>
    </Box>
  )
}
