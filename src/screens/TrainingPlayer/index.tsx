import { useColorScheme } from '@Evolui/contexts'
import { useAtom } from 'jotai'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Center,
  Icon,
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
import { ExCounterType, exCounterDefaultData } from '@Evolui/store/training/egerciciosCounter'
import CustomAlert from '@Evolui/components/atoms/alert/abandonTraining'
import { useRouter } from 'expo-router'
import { Pressable } from 'react-native'

export const TrainingPlayerScreen = () => {
  const { back } = useRouter()
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData, updateExerciseStatus } = useContext(TrainingContext)
  const [, setIsTraining] = useAtom(isTrainingStateAtom)
  const [exCounterType, setExCounterType] = useState<ExCounterType>(exCounterDefaultData)

  const { training_stages, totalExercises, completedExercises, itemActivated } =
    useTrainingData(trainingData)
  const { formattedTime, handleReset } = useTimer()
  const resetTrainingState = useResetTrainingState()
  const { goToTrainingViews } = useNavigateTo()

  const [isAlertVisible, setAlertVisible] = useState(false)
  const [openCountDown, setOpenCountDown] = useState(true)

  const alternaticeActive = useMemo(
    () => itemActivated.exercise?.alternative.find((i) => i.is_selected),
    [itemActivated.exercise]
  )

  const { bottomSheetComponentRenderFunction, presentBottomSheet, height, bottomSheetRef } =
    useBottomSheet({
      title: formattedTime,
      rigthIcon: (
        <Pressable style={{padding: 6}} onPress={()=>{console.log('Go to Spotify')}}>
          <Icon name="music-fill" size={24} />
        </Pressable>
      ),
      openOnInit: !openCountDown,
    })

  const handleCloseSheet = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const bottomSheet = bottomSheetComponentRenderFunction(
    <SheetPLayer
      exCounterType={exCounterType}
      setExCounterType={setExCounterType}
      setAlertVisible={setAlertVisible}
      handleReset={handleReset}
      alternaticeActive={alternaticeActive!}
      trainingData={trainingData}
      setTrainingData={setTrainingData}
      updateExerciseStatus={updateExerciseStatus}
    />
  )

  const handleEnd = (goBack?: boolean) => {
    handleReset()
    setExCounterType(exCounterDefaultData)
    setAlertVisible(false)
    setIsTraining(false)
    resetTrainingState()
    setTrainingData({ ...trainingData, formattedTime: formattedTime })
    handleCloseSheet()
    goBack ? back() : goToTrainingViews({subView:'training-end'})
  }

  useEffect(() => {
    setExCounterType({ ...exCounterType, toDo: totalExercises })
    if (totalExercises === completedExercises) {
      handleEnd()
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
          exCounterType={exCounterType}
          setExCounterType={setExCounterType}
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
          customCallBack={() => setAlertVisible(true)}
          title={<Text.H3Bold textAlign="center">{trainingData.generalData?.title}</Text.H3Bold>}
        />
        <Box p={20} flexDirection="row" justifyContent="center" style={{ display: 'flex' }}>
          <Text.Body style={{ flex: 1 }}>
            Exercício {exCounterType.finished}/{exCounterType.toDo}
          </Text.Body>
          <Text.Body style={{ flex: 1, justifyContent: 'flex-end' }} textAlign="right">
            {formattedTime}
          </Text.Body>
        </Box>
        <TrainingList trainingStages={training_stages!} />
        <Spacer y={170} />
        {bottomSheet}
        <CustomAlert
          isVisible={isAlertVisible}
          onClose={() => setAlertVisible(false)}
          onConfirm={(data) => handleEnd(data.value !== 6)}
        />
      </Box>
    </StandardView>
  )
}
