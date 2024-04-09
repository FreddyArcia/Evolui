import { Box } from '@Evolui/design-system'
import { useState } from 'react'
import { ActionHeader } from './ActionHeader'
import { Equipment } from './Equipment'
import { Muscles } from './Muscles'
import { TrainingData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'

export const EquipmentAndMuscles = (data: TrainingData) => {
  const { colorScheme } = useColorScheme()

  const [stateTab, setStateTab] = useState(1)

  return (
    <Box
      px={0}
      py={8}
      width={'100%'}
      style={{
        gap: 4,
        backgroundColor:
          colorScheme === 'light'
            ? '#ffffff'
            : '#000000',
      }}
    >
      <ActionHeader stateTab={stateTab} setStateTab={setStateTab} />

      {stateTab === 1 && <Equipment {...data} />}
      {stateTab === 2 && <Muscles {...data} />}
    </Box>
  )
}
