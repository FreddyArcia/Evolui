import { Box, switchColor } from '@Evolui/design-system'
import { useState } from 'react'
import { ActionHeader } from './ActionHeader'
import { Equipment } from './Equipment'
import { Muscles } from './Muscles'
import { TrainingData } from '@Evolui/api/training/typeV2'
import { useColorScheme } from '@Evolui/contexts'

export const EquipmentAndMuscles = (data: TrainingData) => {
  const { colorScheme } = useColorScheme()

  const [stateTab, setStateTab] = useState(1)

  return (
    <Box
      px={0}
      py={16}
      width={'100%'}
      style={{
        gap: 4,
        backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
      }}
    >
      <ActionHeader stateTab={stateTab} setStateTab={setStateTab} />

      {stateTab === 1 && <Equipment {...data} />}
      {stateTab === 2 && <Muscles {...data} />}
    </Box>
  )
}
