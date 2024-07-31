import { useColorScheme } from '@Evolui/contexts'
import { useCallback, useContext, useEffect, useMemo } from 'react'
import {
  Absolute,
  Box,
  Center,
  Loader,
  Spacer,
  Text,
  switchColor,
  useBottomSheet,
} from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { ActionsPlayerCommands } from './components/ActionsPlayer'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { TrainingList } from '../Training/components'
import { useTrainingData } from './hook'
import useTimer from '@Evolui/hooks/useTimer'
import { router } from 'expo-router'
import { useAtom } from 'jotai'
import { isTrainingStateAtom, useResetTrainingState } from '@Evolui/store/training'
import { Image } from 'react-native'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { testImg } from '@Evolui/constants'

export const TrainingPlayerScreen = () => {
  const { colorScheme } = useColorScheme()
  const { trainingData, setTrainingData, updateExerciseStatus } = useContext(TrainingContext)
  const { training_stages, totalExercises, completedExercises, itemActivated } =
    useTrainingData(trainingData)
  const { exercise } = itemActivated
  const alternaticeActive = useMemo(
    () => exercise?.alternative.find((i) => i.is_selected),
    [exercise]
  )
  const [, setIsTraining] = useAtom(isTrainingStateAtom)
  const { formattedTime, handleReset } = useTimer()
  const resetTrainingState = useResetTrainingState()

  const navigateToTrainigEnd = useCallback(() => {
    router.navigate({
      pathname: 'training/training-end',
    })
  }, [])

  useEffect(() => {
    if (totalExercises === completedExercises) {
      setIsTraining(false)
      resetTrainingState()
      setTrainingData({ ...trainingData, formattedTime: formattedTime })
      navigateToTrainigEnd()
    }
  }, [completedExercises, totalExercises])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, height, bottomSheetRef } =
    useBottomSheet({
      title: formattedTime,
      openOnInit: true,
    })

  const handleClose = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const bottomSheet = bottomSheetComponentRenderFunction(
    <Box height={height}>
      {alternaticeActive && (
        <Box overflow="hidden" flex={1} maxHeight={height / 1.9} position="relative">
          <Absolute  zIndex={20} top={16} left={16}>
            <Text.Caption>
              Ex. {completedExercises}/{totalExercises}
            </Text.Caption>
          </Absolute>
          {!!alternaticeActive.resource?.thumbnail && !alternaticeActive.resource?.video && (
            <Image
              resizeMethod="resize"
              resizeMode="cover"
              source={
                alternaticeActive.resource?.thumbnail
                  ? { uri: alternaticeActive.resource?.thumbnail }
                  : testImg
              }
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          {!!alternaticeActive.resource?.video && (
            <VideoPlayer
              videoUri={alternaticeActive.resource?.video}
              thumbnailUri={alternaticeActive.resource?.thumbnail!}
            />
          )}
        </Box>
      )}
      {trainingData && (
        <Box overflow="hidden" pb={60}>
          <ActionsPlayerCommands
            onCallBack={handleClose}
            handleReset={handleReset}
            trainingData={trainingData}
            updateExerciseStatus={updateExerciseStatus}
            variant="itemPlayer"
          />
        </Box>
      )}
    </Box>
  )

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
    >
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader
          title={<Text.H3Bold textAlign="center">{trainingData.generalData?.title}</Text.H3Bold>}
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
        {bottomSheet}
      </Box>
    </StandardView>
  )
}
