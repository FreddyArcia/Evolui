import { StagesDataToPlayer } from '@Evolui/api/strapi/training-isolateds/type'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { useColorScheme } from '@Evolui/contexts'
import { GeneralDataPlayer, TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { Absolute, Box, GradientBox, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useContext } from 'react'

export const StartButton = ({
  stagesData,
  generalData,
}: {
  stagesData?: StagesDataToPlayer
  generalData: GeneralDataPlayer
}) => {
  const { colorScheme } = useColorScheme()
  const { setStagesData } = useContext(TrainingContext)
  const { goToFitnessViews } = useNavigateTo()

  // TODO: Continual a grardar la data en el contexto del player
  const handleStartTraining = ({
    stagesData,
    generalData,
  }: {
    stagesData: StagesDataToPlayer
    generalData: GeneralDataPlayer
  }) => {
    const stagesDataTR = JSON.parse(JSON.stringify(stagesData))
    if (stagesDataTR) {
      setStagesData({
        activeTraining: { training_stages: stagesDataTR },
        generalData: generalData,
      })
      goToFitnessViews({ subView: 'training', nestedView: 'player' })
    }
  }

  return (
    <Box width={'100%'}>
      <Box width={'100%'} px={20} mb={8} zIndex={1}>
        <ButtonAtom
          onPress={() => handleStartTraining({ stagesData: stagesData!, generalData: generalData })}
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
