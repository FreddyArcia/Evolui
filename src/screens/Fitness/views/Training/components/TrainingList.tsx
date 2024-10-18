import { TrainingStages } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { Accordion } from './Accordion'
import { useMemo, useState } from 'react'
import { SetData, TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { SetsList } from './setsList'
import { ItemOpen } from './setsList/setItem'

export interface ItemOpenInt {
  roundId: number
  alternativeId: number
  exerciseId: number
  category: string
}

export const TrainingList = ({
  data,
  trainingStages,
}: {
  trainingStages: TrainingStages[]
  data: TrainingIsolatedPopulate
  onCallBack?: () => void
}) => {
  const [itemOpenNew, setItemOpenNew] = useState<ItemOpen | null>(null)
  if (!data.attributes) {
    return
  }

  const warm_ups = useMemo(() => data.attributes.warm_up.data, [data])
  const trainings = useMemo(() => data.attributes.main_training, [data])
  const stretchings = useMemo(() => data.attributes.stretche.data, [data])


  if (trainingStages) {
    return (
      <Box px={16} style={{ gap: 24 }}>
        {warm_ups && (
          <Box width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H4Bold>Aquecimento...</Text.H4Bold>
            </Box>
            <Box>
              <SetsList
                setItemOpen={setItemOpenNew}
                itemOpen={itemOpenNew}
                sets={warm_ups.attributes.Sets}
                nList={1}
              />
              {/* <Accordion data={warm_ups!} onCallBack={handleIsOpenId} itemOpen={itemOpen} /> */}
            </Box>
          </Box>
        )}
        {trainings?.length > 0 && (
          <Box width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H4Bold>Treino</Text.H4Bold>
            </Box>
            <Box>
              <SetsList
                setItemOpen={setItemOpenNew}
                itemOpen={itemOpenNew}
                sets={trainings}
                nList={2}
              />
              {/* <Accordion data={trainings!} onCallBack={handleIsOpenId} itemOpen={itemOpen} /> */}
            </Box>
          </Box>
        )}
        {stretchings && (
          <Box width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H4Bold>Alongamentos</Text.H4Bold>
            </Box>
            <Box>
              <SetsList
                setItemOpen={setItemOpenNew}
                itemOpen={itemOpenNew}
                sets={stretchings.attributes.Sets}
                nList={3}
              />
              {/* <Accordion data={stretchings!} onCallBack={handleIsOpenId} itemOpen={itemOpen} /> */}
            </Box>
          </Box>
        )}
      </Box>
    )
  }
}
