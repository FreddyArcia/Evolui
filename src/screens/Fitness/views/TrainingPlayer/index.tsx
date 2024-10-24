import { useColorScheme } from '@Evolui/contexts'
import { useAtom } from 'jotai'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Box, Icon, Spacer, Text, switchColor, useBottomSheet } from '@Evolui/design-system'
import { isTrainingStateAtom, useResetTrainingState } from '@Evolui/store/training'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { LandingHeader } from '@Evolui/components'
import useTimer from '@Evolui/hooks/useTimer'
import { useTrainingPlayerData } from './hook'
import { TrainingList, UpdatingData } from '../Training/components'
import { ActionsPlayerCommands, SheetPLayer, StartCountDown } from './components'
import { ExCounterType, exCounterDefaultData } from '@Evolui/store/training/egerciciosCounter'
import CustomAlert from '@Evolui/components/atoms/alert/abandonTraining'
import { useRouter } from 'expo-router'
import { Pressable } from 'react-native'

export const TrainingPlayerView = () => {
  const { back } = useRouter()
  const { goToFitnessViews } = useNavigateTo()
  const { colorScheme } = useColorScheme()
  const [isAlertVisible, setAlertVisible] = useState(false)
  const [openCountDown, setOpenCountDown] = useState(true)
  const [, setIsTraining] = useAtom(isTrainingStateAtom)

  const { updateExerciseStatus, stagesData, setStagesData } = useContext(TrainingContext)

  const [exCounterType, setExCounterType] = useState<ExCounterType>(exCounterDefaultData)
  const { totalExercises, itemActivated, trainingIds } = useTrainingPlayerData(stagesData)

  const { formattedTime, handleReset } = useTimer()
  const resetTrainingState = useResetTrainingState()

  const alternaticeActive = useMemo(() => {
    if (!itemActivated) return null
    const altExercise = itemActivated.exercise?.Main_exercise.data
    if (altExercise) return altExercise
    return itemActivated.exercise?.Main_exercise.data
  }, [itemActivated?.exercise])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, height, bottomSheetRef } =
    useBottomSheet({
      title: formattedTime,
      rigthIcon: (
        <Pressable
          style={{ padding: 6 }}
          onPress={() => {
            console.log('Go to Spotify')
          }}
        >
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
      stagesData={stagesData}
      setStagesData={setStagesData}
      updateExerciseStatus={updateExerciseStatus}
    />
  )

  const handleEnd = (goBack?: boolean) => {
    handleReset()
    setExCounterType(exCounterDefaultData)
    setAlertVisible(false)
    setIsTraining(false)
    resetTrainingState()
    setStagesData({ ...stagesData, formattedTime: formattedTime })
    handleCloseSheet()
    goBack ? back() : goToFitnessViews({ subView: 'training', nestedView: 'training-end' })
  }

  useEffect(() => {
    setExCounterType({ ...exCounterType, toDo: totalExercises })
  }, [totalExercises])

  useEffect(() => {
    console.log('[7] [To handleEnd]', exCounterType.finished, exCounterType.toDo, totalExercises)
    if (exCounterType.finished === totalExercises + 1) {
      console.log('[8] [END]')
      handleEnd()
    }
  }, [exCounterType.finished, totalExercises])

  if (!stagesData) {
    return <UpdatingData />
  }

  return (
    <StandardView
      cta={
        <ActionsPlayerCommands
          exCounterType={exCounterType}
          setExCounterType={setExCounterType}
          onCallBack={presentBottomSheet}
          handleReset={handleReset}
          stagesData={stagesData}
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
          title={<Text.H3Bold textAlign="center">{stagesData.generalData?.Name}</Text.H3Bold>}
        />
        <Box p={16} flexDirection="row" justifyContent="center">
          <Text.Body style={{ flex: 1 }}>
            Exercício {exCounterType.finished}/{exCounterType.toDo}
          </Text.Body>
          <Text.Body style={{ flex: 1, justifyContent: 'flex-end' }} textAlign="right">
            {formattedTime}
          </Text.Body>
        </Box>
        <Box>
          <TrainingList
            stagesData={stagesData.activeTraining?.training_stages!}
            training_uuid={stagesData.generalData?.training_uuid!}
          />
        </Box>
        <Spacer y={220} />
        {bottomSheet}
        {isAlertVisible && (
          <CustomAlert
            isVisible={isAlertVisible}
            onClose={() => setAlertVisible(false)}
            onConfirm={(data) => handleEnd(data.value !== 6)}
          />
        )}
      </Box>
    </StandardView>
  )
}
