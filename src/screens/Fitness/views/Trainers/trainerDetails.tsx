import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { TrainerHero } from '../../components/trainers/trainerHero'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { ActivityIndicator, Dimensions } from 'react-native'
import { TrainerHeadline } from '../../components/trainers/trainerHeadline'
import { AboutTrainer } from '../../components/trainers/aboutTrainer'
import { TrainingTypeSlider } from '../../components/trainers/trainingTypeSlider'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { ProgramsList } from '../../components/programs/programList'
import { TrainingIsolatedsList } from '../../components/training-isolateds/trainingIsolatedsList'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useTrainerDetailsScreen } from '../../hooks/useTrainerDetailsScreen'

interface TrainerDetailsProps {
  trainer_uuid: string
}

export const TrainerDetailsView = ({ trainer_uuid }: TrainerDetailsProps) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')

  const { step, setStep, programs, trainingIsolateds, trainer, loading } =
    useTrainerDetailsScreen(trainer_uuid)

  if (!trainer || !trainer.attributes || loading) {
    return (
      <StandardView
        topColor="body_secondary_bg"
        style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
      >
        <LandingHeader title={<Text textAlign="center"></Text>} />
        <Box style={{ height: height - 200 }} justifyContent="center" alignItems="center">
          <ActivityIndicator
            color={switchColor(colorScheme, 'brand_primary_color')}
            size={'large'}
          />
        </Box>
      </StandardView>
    )
  }

  const tabViewData = [
    {
      title: 'Programas',
      content: programs?.length! === 0 ? (
        <Box p={171} px={16} pt={16} alignItems="center">
          <Text.Body>Nenhum programa encontrado!</Text.Body>
        </Box>
      ) : (
        <ProgramsList data={programs as ProgramPopulate[]} seeAll={true} />
      ),
    },
    {
      title: 'Treinos',
      content: trainingIsolateds?.length! === 0 ? (
        <Box p={171} px={16} pt={16} alignItems="center">
          <Text.Body>Nenhum treino encontrado!</Text.Body>
        </Box>
      ) : (
        <TrainingIsolatedsList
          data={trainingIsolateds as TrainingIsolatedPopulate[]}
          seeAll={true}
        />
      ),
    },
  ]

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center"></Text>} />
      <TrainerHero data={trainer as TrainerPopulate} onCallBack={() => {}} />
      <TrainerHeadline {...(trainer as TrainerPopulate)} />
      <AboutTrainer>{trainer.attributes.Description}</AboutTrainer>
      <TrainingTypeSlider data={(trainer as TrainerPopulate).attributes.TrainingType} />
      <Box py={24} style={{ gap: 32 }}>
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
    </StandardView>
  )
}
