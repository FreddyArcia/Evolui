import { TrainingStages } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { Accordion } from './Accordion'
import { useMemo, useState } from 'react'
import { SetData, TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { SetsList } from './setsList'

export interface ItemOpenInt {
  roundId: number
  alternativeId: number
  exerciseId: number
  category: string
}
const itemOpenInt = { roundId: 0, alternativeId: 0, exerciseId: 0, category: '' }

export const TrainingList = ({
  data,
  trainingStages,
}: {
  trainingStages: TrainingStages[]
  data: TrainingIsolatedPopulate
  onCallBack?: () => void
}) => {
  const [itemOpen, setItemOpen] = useState(itemOpenInt)

  if (!data.attributes) {
    return
  }

  const warm_ups = useMemo(() => data.attributes.stretche.data, [data])

  const trainings = useMemo(
    () => trainingStages.filter((item) => item.category === 'trainings'),
    [trainingStages]
  )
  const stretchings = useMemo(() => data.attributes.warm_up.data, [data])

  const handleIsOpenId = (exerciseId: number, roundId: number, category: string) => {
    if (exerciseId) {
      if (
        exerciseId === itemOpen.exerciseId &&
        roundId === itemOpen.roundId &&
        category === itemOpen.category
      ) {
        setItemOpen(itemOpenInt)
      } else {
        setItemOpen({ ...itemOpen, roundId: roundId, exerciseId: exerciseId, category: category })
      }
    }
  }
  if (trainingStages) {
    return (
      <Box px={16} style={{ gap: 24 }}>
        {warm_ups && (
          <Box width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H4Bold>Aquecimento..</Text.H4Bold>
            </Box>
            <Box>
            <SetsList sets={warm_ups.attributes.Sets} />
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
              <Accordion data={trainings!} onCallBack={handleIsOpenId} itemOpen={itemOpen} />
            </Box>
          </Box>
        )}
        {stretchings && (
          <Box width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H4Bold>Alongamentos</Text.H4Bold>
            </Box>
            <Box>
              {/* <Accordion data={stretchings!} onCallBack={handleIsOpenId} itemOpen={itemOpen} /> */}
            </Box>
          </Box>
        )}
      </Box>
    )
  }
}
