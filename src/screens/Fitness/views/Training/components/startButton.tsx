import { StagesDataToPlayer } from '@Evolui/api/strapi/training-isolateds/type'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useColorScheme } from '@Evolui/contexts'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { Absolute, Box, GradientBox, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useContext } from 'react'

export const StartButton = ({
  stagesData,
  training_uuid,
  program_uuid,
}: {
  stagesData?: StagesDataToPlayer
  training_uuid: string
  program_uuid?: string | null
}) => {
  const { colorScheme } = useColorScheme()
  const { setStagesData } = useContext(TrainingContext)
  const { goToFitnessViews } = useNavigateTo()

  // TODO: Continual a grardar la data en el contexto del player
  const handleStartTraining = ({
    stagesData,
    training_uuid,
    program_uuid,
  }: {
    stagesData: StagesDataToPlayer
    training_uuid: string
    program_uuid?: string | null
  }) => {
    const stagesDataTR = JSON.parse(JSON.stringify(stagesData))
    if (stagesDataTR) {
      setStagesData({
        activeTraining: { training_stages: stagesDataTR },
        generalData: {
          Name: stagesDataTR?.Name!,
          uuid: training_uuid,
          weeks: '',
          days: '',
          program_uuid: program_uuid!,
        },
      })
      goToFitnessViews({ subView: 'training', nestedView: 'player' })
    }
  }
  return (
    <Box width={'100%'}>
      <Box width={'100%'} px={20} mb={8} zIndex={1}>
        <ButtonAtom
          onPress={() =>
            handleStartTraining({ stagesData: stagesData!, training_uuid, program_uuid })
          }
          style={{ width: '100%' }}
        >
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
