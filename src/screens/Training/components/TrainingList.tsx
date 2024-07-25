import { TrainingStages } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { Accordion } from './Accordion'
import { useMemo, useState } from 'react'

export interface ItemOpenInt {
  roundId: number
  alternativeId: number
  exerciseId: number
  category: string
}
const itemOpenInt = { roundId: 0, alternativeId: 0, exerciseId: 0, category: '' }

export const TrainingList = ({
  onCallBack,
  trainingStages,
}: {
  trainingStages: TrainingStages[]
  onCallBack?: () => void
}) => {
  const [itemOpen, setItemOpen] = useState(itemOpenInt)

  const warm_ups = useMemo(
    () => trainingStages.filter((item) => item.category === 'warm_ups'),
    [trainingStages]
  )
  const trainings = useMemo(
    () => trainingStages.filter((item) => item.category === 'trainings'),
    [trainingStages]
  )
  const stretchings = useMemo(
    () => trainingStages.filter((item) => item.category === 'stretchings'),
    [trainingStages]
  )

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
      <Box>
        {warm_ups?.length! > 0 && (
          <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H5Bold>Aquecimento</Text.H5Bold>
            </Box>
            <Box>
              <Accordion data={warm_ups!} onCallBack={handleIsOpenId} itemOpen={itemOpen} />
            </Box>
          </Box>
        )}
        {trainings?.length > 0 && (
          <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H5Bold>Treino</Text.H5Bold>
            </Box>
            <Box>
              <Accordion data={trainings!} onCallBack={handleIsOpenId} itemOpen={itemOpen} />
            </Box>
          </Box>
        )}
        {stretchings?.length! > 0 && (
          <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H5Bold>Alongamentos</Text.H5Bold>
            </Box>
            <Box>
              <Accordion data={stretchings!} onCallBack={handleIsOpenId} itemOpen={itemOpen} />
            </Box>
          </Box>
        )}
      </Box>
    )
  }
}
