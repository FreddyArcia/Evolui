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
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { LandingHeader } from '@Evolui/components'
import { useAtom } from 'jotai'
import { hasActiveProgram } from '@Evolui/store/fitness/hasActiveProgram'
import SuccessAddedProgramAlert from '@Evolui/components/atoms/alert/successAddedProgram'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { canceledProgram } from '@Evolui/store/fitness/canceledProgram'
import CanceledProgramAlert from '@Evolui/components/atoms/alert/canceledProgram'
import ChangesSavedAlert from '@Evolui/components/atoms/alert/changesSaved'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'

export const FitnessScreen = () => {
  const [activeProgramAtom] = useAtom(hasActiveProgram)
  const [cancelProgramAtom] = useAtom(canceledProgram)
  const [changesSavedAtom] = useAtom(changesSaved)

  const { height } = Dimensions.get('window')
  const {
    step,
    setStep,
    refreshing,
    refreshData,
    programs,
    trainingIsolateds,
    trainers,
    loading,
    handlePopUpClose,
    activeProgram,
    resetScrollKey,
  } = useFitnessScreen()

  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  if (loading) {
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
      content: !programs ? (
        <Box p={171} px={16} pt={16} alignItems="center">
          <Text.Body>Nenhum programa encontrado!</Text.Body>
        </Box>
      ) : (
        <ProgramsList
          data={programs as ProgramPopulate[]}
          activeProgram={activeProgram?.activeProgram}
        />
      ),
    },
    {
      title: 'Treinos',
      content: !trainingIsolateds ? (
        <Box p={171} px={16} pt={16} alignItems="center">
          <Text.Body>Nenhum treino encontrado!</Text.Body>
        </Box>
      ) : (
        <TrainingIsolatedsList data={trainingIsolateds as TrainingIsolatedPopulate[]} />
      ),
    },
  ]

  return (
    <StandardView
      key={resetScrollKey}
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
        <ButtonAtom
          variant="link"
          styleText={{ color: '#ABABA9', padding: 8 }}
          onPress={() => {
            goToFitnessViews({
              subView: 'trainers',
            })
          }}
        >
          Ver mais
        </ButtonAtom>
      </Row>
      <Row px={16} justifyContent="space-between" alignItems="center">
        <TrainerSlider data={trainers as TrainerPopulate[]} />
      </Row>
      <Spacer y={0} />
      {cancelProgramAtom && (
        <CanceledProgramAlert
          isVisible={cancelProgramAtom}
          onClose={handlePopUpClose}
          onConfirm={handlePopUpClose}
        />
      )}
      {activeProgramAtom && (
        <SuccessAddedProgramAlert
          isVisible={activeProgramAtom}
          onClose={handlePopUpClose}
          onConfirm={handlePopUpClose}
        />
      )}
      {changesSavedAtom && (
        <ChangesSavedAlert
          isVisible={changesSavedAtom}
          onClose={handlePopUpClose}
          onConfirm={handlePopUpClose}
        />
      )}
    </StandardView>
  )
}
