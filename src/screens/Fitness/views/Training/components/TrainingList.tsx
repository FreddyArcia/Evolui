import { TrainingStages } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { useEffect, useState } from 'react'
import {
  StagesDataToPlayer,
  TrainingIsolatedPopulate,
} from '@Evolui/api/strapi/training-isolateds/type'
import { SetsList } from './setsList'
import { ItemOpen } from './setsList/setItem'

export interface ItemOpenInt {
  roundId: number
  alternativeId: number
  exerciseId: number
  category: string
}

export const TrainingList = ({
  stagesData,
  training_uuid,
}: {
  trainingStages?: TrainingStages[]
  training_uuid: string
  stagesData: StagesDataToPlayer | null
  onCallBack?: () => void
}) => {
  const [itemOpenNew, setItemOpenNew] = useState<ItemOpen | null>(null)
  if (!stagesData) {
    return
  }
  const { warm_up, stretche, main_training } = stagesData

  return (
    <Box px={16} style={{ gap: 24 }}>
      {warm_up && (
        <Box width={'100%'} style={{ gap: 16 }}>
          <Box style={{ gap: 8 }}>
            <Text.H4Bold>Aquecimento</Text.H4Bold>
          </Box>
          <Box>
            <SetsList
              training_uuid={training_uuid}
              setItemOpen={setItemOpenNew}
              itemOpen={itemOpenNew}
              sets={warm_up}
              nList={1}
            />
          </Box>
        </Box>
      )}
      {main_training && (
        <Box width={'100%'} style={{ gap: 16 }}>
          <Box style={{ gap: 8 }}>
            <Text.H4Bold>Treino</Text.H4Bold>
          </Box>
          <Box>
            <SetsList
              training_uuid={training_uuid}
              setItemOpen={setItemOpenNew}
              itemOpen={itemOpenNew}
              sets={main_training}
              nList={2}
            />
          </Box>
        </Box>
      )}
      {stretche && (
        <Box width={'100%'} style={{ gap: 16 }}>
          <Box style={{ gap: 8 }}>
            <Text.H4Bold>Alongamentos</Text.H4Bold>
          </Box>
          <Box>
            <SetsList
              training_uuid={training_uuid}
              setItemOpen={setItemOpenNew}
              itemOpen={itemOpenNew}
              sets={stretche}
              nList={3}
            />
          </Box>
        </Box>
      )}
    </Box>
  )
}
