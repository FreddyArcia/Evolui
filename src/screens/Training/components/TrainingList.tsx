import { TrainingStages } from '@Evolui/api/training/type'
import { Box, Text } from '@Evolui/design-system'
import { Accordion } from './Accordion'
import { useState } from 'react'
import { wait } from '@Evolui/utils'

export const TrainingList = ({ trainingStages }: { trainingStages: TrainingStages }) => {
  const [itemOpen, setItemOpen] = useState({ id: 0, category: '' })
  const handleIsOpenId = (id: number, category: string) => {
    if (id) {
      if (id === itemOpen.id && category === itemOpen.category) {
        setItemOpen({ id: 0, category: '' })
      } else {
        setItemOpen({ id: 0, category: '' })
        wait(1).then(() => {
          setItemOpen({ id, category })
        })
      }
    }
  }
  if (trainingStages) {
    return (
      <Box>
        {trainingStages.warm_ups?.length! > 0 && (
          <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H5Bold>Aquecimento</Text.H5Bold>
            </Box>
            <Box>
              <Accordion
                category={'warm_ups'}
                data={trainingStages.warm_ups!}
                onCallBack={handleIsOpenId}
                itemOpen={itemOpen}
              />
            </Box>
          </Box>
        )}
        <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
          <Box style={{ gap: 8 }}>
            <Text.H5Bold>Treino</Text.H5Bold>
          </Box>
          <Box>
            <Accordion
              category={'trainings'}
              data={trainingStages.trainings!}
              onCallBack={handleIsOpenId}
              itemOpen={itemOpen}
            />
          </Box>
        </Box>
        {trainingStages.stretchings?.length! > 0 && (
          <Box py={24} px={20} width={'100%'} style={{ gap: 16 }}>
            <Box style={{ gap: 8 }}>
              <Text.H5Bold>Alongamentos</Text.H5Bold>
            </Box>
            <Box>
              <Accordion
                category={'stretchings'}
                data={trainingStages.stretchings!}
                onCallBack={handleIsOpenId}
                itemOpen={itemOpen}
              />
            </Box>
          </Box>
        )}
      </Box>
    )
  }
}
