import { Absolute, Box, Spacer, Text, switchColor } from '@Evolui/design-system'
import { ActionsPlayerCommands } from './ActionsPlayer'
import { Dimensions, Image, Pressable } from 'react-native'
import { StagesDataStorePlayer, useColorScheme } from '@Evolui/contexts'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { testImg } from '@Evolui/constants'
// import { AlternativeTraining } from '@Evolui/api/training/type'
import { Dispatch, SetStateAction, useState } from 'react'
import { useAtom } from 'jotai'
import { ExCounterType, appTotalRestTime } from '@Evolui/store/training/egerciciosCounter'
import CircleProgress from '@Evolui/components/animations/CircleProgress'
import { ActionsPlayerOnCallBackType } from './type'
import { ExerciseData, ExercisesData } from '@Evolui/api/strapi/exercises/type'
import { isIOS } from '@Evolui/design-system/utils/PlatformUtil'
import { ExerciseAdditionalInfoScreen } from '../../ExerciseAdditionalInfo'
import { ExerciseAlternativesScreen } from '../../ExerciseAlternatives'

export type AlternativeTraining =
  | (ExercisesData & {
      is_selected?: boolean
    })
  | undefined

interface SheetPLayerProps {
  exCounterType: ExCounterType
  setExCounterType: Dispatch<SetStateAction<ExCounterType>>
  setAlertVisible: Dispatch<SetStateAction<boolean>>
  handleReset: () => void
  alternaticeActive: ExerciseData
  stagesData: StagesDataStorePlayer
  setStagesData: (data: StagesDataStorePlayer) => void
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
  stagesData,
  setStagesData,
  updateExerciseStatus,
  setExCounterType,
  exCounterType,
}: SheetPLayerProps) => {
  const { colorScheme } = useColorScheme()
  const [view, setView] = useState<'player' | 'exercise-aditional_info' | 'exercise-alternatives'>(
    'player'
  )
  const thumbnail = alternaticeActive?.attributes.Thumbnail.data?.attributes.url
  const video = alternaticeActive?.attributes.Video.data.attributes.url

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
  if (view === 'exercise-alternatives') {
    return (
      <ExerciseAlternativesScreen
        variant="view"
        forcedTrainingData={stagesData}
        setForcedTrainingData={setStagesData}
        onCallBack={() => setView('player')}
      />
    )
  }

  if (view === 'exercise-aditional_info') {
    return (
      <ExerciseAdditionalInfoScreen
        variant="view"
        forcedTrainingData={stagesData}
        onCallBack={() => setView('player')}
      />
    )
  }

  if (view === 'player')
    return (
      <Box height={height}>
        {alternaticeActive && (
          <Box
            overflow="hidden"
            flex={1}
            maxHeight={height / (isIOS ? 1.98 : 2.1)}
            position="relative"
          >
            <Box>
              {exCounterType?.isResting ? (
                <Absolute
                  zIndex={2}
                  width={'100%'}
                  height={height / (isIOS ? 1.98 : 2.1)}
                  style={{
                    backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
                    borderRadius: 12,
                  }}
                >
                  <Box
                    style={{
                      gap: 32,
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
                        height: 210,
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
                        size={210}
                        strokeWidth={12}
                        progressColor="#3479F6"
                        backgroundColor="#ffffff"
                      />
                      <Absolute zIndex={2}>
                        <Text.H1Bold
                          color={switchColor(colorScheme, 'brand_primary_color')}
                          fontSize={50}
                        >
                          {exCounterType?.restTime}
                        </Text.H1Bold>
                      </Absolute>
                    </Box>
                  </Box>
                </Absolute>
              ) : (
                <>
                  <Absolute zIndex={20} top={16} left={16}>
                    <Text.Caption>
                      Ex. {exCounterType?.finished} / {exCounterType?.toDo}
                    </Text.Caption>
                  </Absolute>
                  {!video ? (
                    <Image
                      resizeMethod="resize"
                      resizeMode="cover"
                      source={thumbnail ? { uri: thumbnail } : testImg}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <VideoPlayer
                      isPlay={exCounterType?.trainingIsPlay}
                      videoUri={video}
                      thumbnailUri={thumbnail ?? testImg}
                    />
                  )}
                </>
              )}
            </Box>
          </Box>
        )}
        {stagesData && (
          <Box overflow="hidden" pt={isIOS ? 8 : 0}>
            <ActionsPlayerCommands
              exCounterType={exCounterType}
              setExCounterType={setExCounterType}
              onCallBack={handleChangeView}
              handleReset={handleReset}
              stagesData={stagesData}
              updateExerciseStatus={updateExerciseStatus}
              variant="itemPlayer"
            />
          </Box>
        )}
        <Box width={'full'} alignItems="center">
          <Spacer y={16} />
          <Pressable onPress={handleBack}>
            <Text.Body style={{ color: '#AFABA4' }}>Sair</Text.Body>
          </Pressable>
          <Spacer y={6} />
        </Box>
      </Box>
    )
}
