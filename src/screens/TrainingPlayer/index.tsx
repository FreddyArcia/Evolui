import { useColorScheme } from '@Evolui/contexts'
import { useCallback, useContext, useEffect } from 'react'
import { Box, Center, Loader, Spacer, Text, switchColor } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { ActionsPlayerCommands } from './components/ActionsPlayer'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { TrainingList } from '../Training/components'
import useTrainingData from './hook/useTrainingData'
import useTimer from '@Evolui/hooks/useTimer'
import { router } from 'expo-router'
import { useAtom } from 'jotai'
import { isTrainingStateAtom, useResetTrainingState } from '@Evolui/store/training'

export const TrainingPlayerScreen = () => {
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData } = useContext(TrainingContext)

  const { training_stages, totalExercises, completedExercises } =
    useTrainingData(trainingData)

  const [, setIsTraining] = useAtom(isTrainingStateAtom);

  const { formattedTime, handleReset } = useTimer()

  const resetTrainingState = useResetTrainingState()
  
  useEffect(() => {
    resetTrainingState();
  }, []);


  const navigateToTrainigEnd = useCallback(() => {
    router.navigate({
      pathname: 'training/training-end',
    })
  }, [])

  useEffect(() => {
    if(totalExercises === completedExercises){
      setIsTraining(false);
      resetTrainingState();
      setTrainingData({...trainingData, formattedTime: formattedTime});
      navigateToTrainigEnd();
    }
  }, [completedExercises, totalExercises]);

  if (!trainingData) {
    return (
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
          <Loader type="circle" />
        </Box>
      </Center>
    )
  }

  return (
    <StandardView
      cta={<ActionsPlayerCommands handleReset={handleReset} />}
      topColor="body_secondary_bg"
    >
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader
          title={<Text.H2Bold textAlign="center">{trainingData.generalData?.title}</Text.H2Bold>}
        />
        <Box>
          <Box p={20} flexDirection="row" justifyContent="center" style={{ display: 'flex' }}>
            <Box style={{ flex: 1 }}>
              <Text>
                Exercício {completedExercises}/{totalExercises}
              </Text>
            </Box>
            <Box style={{ flex: 1 }} justifyContent="flex-end">
              <Text textAlign="right">{formattedTime}</Text>
            </Box>
          </Box>
          <Box>
            <TrainingList trainingStages={training_stages!} />
          </Box>
        </Box>
        <Spacer y={170} />
      </Box>
    </StandardView>
  )
}
