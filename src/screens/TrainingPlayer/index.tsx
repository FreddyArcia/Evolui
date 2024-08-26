import { useColorScheme } from '@Evolui/contexts'
import { useAtom } from 'jotai'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Center,
  Loader,
  Spacer,
  Text,
  switchColor,
  useBottomSheet,
} from '@Evolui/design-system'
import { isTrainingStateAtom, useResetTrainingState } from '@Evolui/store/training'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { LandingHeader } from '@Evolui/components'
import useTimer from '@Evolui/hooks/useTimer'
import { useTrainingData } from './hook'
import { TrainingList } from '../Training/components'
import { ActionsPlayerCommands, SheetPLayer, StartCountDown } from './components'
import {
  EgerciciosCounterType,
  appEgerciciosCounterAtom,
} from '@Evolui/store/training/egerciciosCounter'

export const TrainingPlayerScreen = () => {
  const { colorScheme } = useColorScheme()
  const [egerciciosCounterType, setEgerciciosCounterType] =
    useAtom<EgerciciosCounterType>(appEgerciciosCounterAtom)

  const { trainingData, setTrainingData, updateExerciseStatus } = useContext(TrainingContext)
  const { training_stages, totalExercises, completedExercises, itemActivated } =
    useTrainingData(trainingData)
  const { exercise } = itemActivated
  const alternaticeActive = useMemo(
    () => exercise?.alternative.find((i) => i.is_selected),
    [exercise]
  )
  const [openCountDown, setOpenCountDown] = useState(true)
  const [, setIsTraining] = useAtom(isTrainingStateAtom)
  const { formattedTime, handleReset } = useTimer()
  const resetTrainingState = useResetTrainingState()

  const { goToTrainingViews } = useNavigateTo()

  const { bottomSheetComponentRenderFunction, presentBottomSheet, height, bottomSheetRef } =
    useBottomSheet({
      title: formattedTime,
      openOnInit: !openCountDown,
    })

  const handleClose = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const bottomSheet = bottomSheetComponentRenderFunction(
    <SheetPLayer
      handleClose={handleClose}
      handleReset={handleReset}
      alternaticeActive={alternaticeActive!}
      trainingData={trainingData}
      totalExercises={totalExercises}
      completedExercises={completedExercises}
      updateExerciseStatus={updateExerciseStatus}
    />
  )

  useEffect(() => {
    setEgerciciosCounterType({ ...egerciciosCounterType, toDo: totalExercises })
    if (totalExercises === completedExercises) {
      setIsTraining(false)
      resetTrainingState()
      setTrainingData({ ...trainingData, formattedTime: formattedTime })
      handleClose()
      goToTrainingViews('training-end')
    }
  }, [completedExercises, totalExercises])

  if (!trainingData) {
    return (
      <Center height={height}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
          <Loader type="circle" />
        </Box>
      </Center>
    )
  }

  return (
    <StandardView
      cta={
        <ActionsPlayerCommands
          onCallBack={presentBottomSheet}
          handleReset={handleReset}
          trainingData={trainingData}
          updateExerciseStatus={updateExerciseStatus}
          variant="listPlayer"
        />
      }
      topColor="body_secondary_bg"
      hookBottom={
        openCountDown ? <StartCountDown setOpenCountDown={setOpenCountDown} /> : undefined
      }
    >
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader
          title={<Text.H3Bold textAlign="center">{trainingData.generalData?.title}</Text.H3Bold>}
        />
        <Box>
          <Box p={20} flexDirection="row" justifyContent="center" style={{ display: 'flex' }}>
            <Box style={{ flex: 1 }}>
              <Text>
                Exercício {egerciciosCounterType.finished} / {egerciciosCounterType.toDo}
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
        {bottomSheet}
      </Box>
    </StandardView>
  )
}
