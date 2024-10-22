import { Absolute, Box, Text, switchColor } from '@Evolui/design-system'
import { ActionsPlayerCommands } from './ActionsPlayer'
import { Dimensions, Image, Pressable } from 'react-native'
import { TrainingStorePlayer, useColorScheme } from '@Evolui/contexts'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { testImg } from '@Evolui/constants'
import { AlternativeTraining } from '@Evolui/api/training/type'
import { Dispatch, SetStateAction, useState } from 'react'
import { useAtom } from 'jotai'
import { ExCounterType, appTotalRestTime } from '@Evolui/store/training/egerciciosCounter'
import CircleProgress from '@Evolui/components/animations/CircleProgress'
import { ActionsPlayerOnCallBackType } from './type'
import { ExerciseAdditionalInfoScreen } from '@Evolui/screens/ExerciseAdditionalInfo'
import { ExerciseAlternativesScreen } from '@Evolui/screens/ExerciseAlternatives'

interface SheetPLayerProps {
  exCounterType: ExCounterType
  setExCounterType: Dispatch<SetStateAction<ExCounterType>>
  setAlertVisible: Dispatch<SetStateAction<boolean>>
  handleReset: () => void
  alternaticeActive: AlternativeTraining
  trainingData: TrainingStorePlayer
  setTrainingData: (data: TrainingStorePlayer) => void
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void
}

export const SheetPLayer = ({
  setAlertVisible,
  handleReset,
  alternaticeActive,
  trainingData,
  setTrainingData,
  updateExerciseStatus,
  setExCounterType,
  exCounterType,
}: SheetPLayerProps) => {
  const { colorScheme } = useColorScheme()
  const [view, setView] = useState<'player' | 'exercise-aditional_info' | 'exercise-alternatives'>(
    'player'
  )

  const [totalRestTime] = useAtom(appTotalRestTime)

  const { height } = Dimensions.get('window')
  const handleBack = () => {
    setAlertVisible(true)
  }

  const handleChangeView = (type: ActionsPlayerOnCallBackType) => {
    if (type === 'exercise-aditional_info') {
      setView('exercise-aditional_info')
    } else if (type === 'exercise-alternatives') {
      setView('exercise-alternatives')
    } else {
      setView('player')
    }
  }
  if (view === 'exercise-alternatives')
    return (
      <ExerciseAlternativesScreen
        variant="view"
        forcedTrainingData={trainingData}
        setForcedTrainingData={setTrainingData}
        onCallBack={() => setView('player')}
      />
    )

  if (view === 'exercise-aditional_info')
    return (
      <ExerciseAdditionalInfoScreen
        variant="view"
        forcedTrainingData={trainingData}
        onCallBack={() => setView('player')}
      />
    )

  if (view === 'player')
    return (
      <Box height={height}>
        {alternaticeActive && (
          <Box overflow="hidden" flex={1} maxHeight={height / 1.95} position="relative">
            <Box>
              {exCounterType?.isResting && (
                <Absolute
                  zIndex={2}
                  width={'100%'}
                  height={height / 1.9}
                  style={{
                    backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
                    borderRadius: 12,
                  }}
                >
                  <Box
                    style={{
                      gap: 46,
                      height: '100%',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Box style={{ gap: 8 }}>
                      <Text.BodyBold style={{ textAlign: 'center' }}>Descanso</Text.BodyBold>
                      <Text.Body style={{ textAlign: 'center' }}>
                        {totalRestTime} segundos
                      </Text.Body>
                    </Box>
                    <Box
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: 230,
                      }}
                    >
                      {/* <CircleProgressLottie
                      currentValue={100}
                      maxValue={100}
                      duration={totalRestTime}
                      size={460}
                    /> */}
                      <CircleProgress
                        currentValue={totalRestTime - exCounterType?.restTime}
                        maxValue={totalRestTime}
                        duration={1000}
                        size={230}
                        strokeWidth={12}
                        progressColor="#3479F6"
                        backgroundColor="#ffffff"
                      />
                      <Absolute zIndex={2}>
                        <Text.H1Bold
                          color={switchColor(colorScheme, 'brand_primary_color')}
                          fontSize={57}
                        >
                          {exCounterType?.restTime}
                        </Text.H1Bold>
                      </Absolute>
                    </Box>
                  </Box>
                </Absolute>
              )}
              <Absolute zIndex={20} top={16} left={16}>
                <Text.Caption>
                  Ex. {exCounterType?.finished} / {exCounterType?.toDo}
                </Text.Caption>
              </Absolute>
              {!!alternaticeActive.resource?.thumbnail &&
                !alternaticeActive.resource?.video &&  (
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
                  isPlay={exCounterType?.trainingIsPlay}
                  videoUri={alternaticeActive.resource?.video}
                  thumbnailUri={alternaticeActive.resource?.thumbnail!}
                />
              )}
            </Box>
          </Box>
        )}
        {trainingData && (
          <Box overflow="hidden" pb={1}>
            <ActionsPlayerCommands
              exCounterType={exCounterType}
              setExCounterType={setExCounterType}
              onCallBack={handleChangeView}
              handleReset={handleReset}
              trainingData={trainingData}
              updateExerciseStatus={updateExerciseStatus}
              variant="itemPlayer"
            />
          </Box>
        )}
        <Box width={'full'} alignItems="center">
          <Pressable onPress={handleBack}>
            <Text.Body style={{ color: '#AFABA4' }}>Sair</Text.Body>
          </Pressable>
        </Box>
      </Box>
    )
}
