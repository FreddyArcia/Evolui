import { useColorScheme } from '@Evolui/contexts'
import { useFitnessScreen } from './hooks/useFitnessScreen'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Row, Spacer, Text, switchColor } from '@Evolui/design-system'
import { FitnessHeader } from './components/Header'
import { TabViewMolecule } from '@Evolui/components/molecules/tabView'
import { ButtonAtom } from '@Evolui/components/atoms'
import { TrainerSlider } from './components/trainers/trainerSlider'
import { ActivityIndicator, Dimensions } from 'react-native'
import { ProgramsList } from './components/programs/programList'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedsList } from './components/training-isolateds/trainingIsolatedsList'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useGetTrainers } from '@Evolui/hooks/api/trainers/useGetTrainers'
import { useEffect } from 'react'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'

export const FitnessScreen = () => {
  const { height } = Dimensions.get('window')
  const { step, setStep, refreshing, refreshData, programs, trainingIsolateds } = useFitnessScreen()
  const {handleGetTrainers, trainers} = useGetTrainers({populate: true})
  const { colorScheme } = useColorScheme()

  useEffect(()=>{
    if(!trainers){
      handleGetTrainers()
    }
  },[trainers])

  const tabViewData = [
    {
      title: 'Programas',
      content: !programs ? (
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      ) : (
        <ProgramsList data={programs as ProgramPopulate[]} />
      ),
    },
    {
      title: 'Treinos',
      content: !trainingIsolateds ? (
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      ) : (
        <TrainingIsolatedsList data={trainingIsolateds as TrainingIsolatedPopulate[]} />
      ),
    },
  ]
  
  return (
    <StandardView
      withBottomBar
      refreshing={refreshing}
      onRefresh={refreshData}
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <FitnessHeader />
      <Box py={24} style={{ gap: 32 }}>
        <TabViewMolecule step={step} setStep={setStep} data={tabViewData} />
      </Box>
      <Row px={16} justifyContent="space-between" alignItems="center">
        <Text.H4Bold>Treinadoras</Text.H4Bold>
        <ButtonAtom variant="link" styleText={{ color: '#ABABA9', padding: 8 }}>
          Ver mais
        </ButtonAtom>
      </Row>
      <TrainerSlider
        data={trainers as TrainerPopulate[]}
      />
      <Spacer y={60} />
    </StandardView>
  )
}
