import { StagesDataToPlayer, TraIsoAttributes } from '@Evolui/api/strapi/training-isolateds/type'
import { TrainingData } from '@Evolui/api/training/type'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { Absolute, Box, GradientBox, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useContext } from 'react'

export const StartButton = ({
  dataTR,
  stagesData,
  trainingData,
}: {
  dataTR: TrainingData | null
  stagesData: StagesDataToPlayer | null
  trainingData: Partial<TraIsoAttributes>
}) => {
  const { colorScheme } = useColorScheme()
  const { setTrainingData, setStagesData } = useContext(TrainingContext)
  const { goToTrainingViews, goToFitnessViews } = useNavigateTo()

  // TODO: Continual a grardar la data en el contecto del player
  const handleStartTraining = (dataTR: TrainingData) => {
    const stagesDataTR = JSON.parse(JSON.stringify(stagesData))
    if (stagesDataTR) {
      setStagesData({
        activeTraining: { training_stages: stagesDataTR },
        generalData: { Name: stagesDataTR?.Name!, uuid: stagesDataTR.uuid },
      })
      goToFitnessViews({ subView: 'training', nestedView: 'player' })
    }

    // TODO: OLD
    const newDataTR = JSON.parse(JSON.stringify(dataTR))
    if (newDataTR) {
      setTrainingData({
        activeTraining: {
          training_stages: newDataTR.training_stages,
        },
        generalData: {
          ...newDataTR,
        },
      })
      // goToTrainingViews({ subView: 'training-player' })
    }
  }
  return (
    <Box width={'100%'}>
      <Box width={'100%'} px={20} mb={8} zIndex={1}>
        <ButtonAtom onPress={() => handleStartTraining(dataTR!)} style={{ width: '100%' }}>
          Começar
        </ButtonAtom>
      </Box>
      <Absolute zIndex={0} bottom={-24} left={0} height={'120%'} width={'100%'}>
        <GradientBox
          height={'100%'}
          width={'100%'}
          colors={[
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 'transparent'),
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 90),
            addAlphaToColor(switchColor(colorScheme, 'body_primary_bg')),
          ]}
        />
      </Absolute>
    </Box>
  )
}
