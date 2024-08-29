import { Absolute, Box, Text, switchColor } from '@Evolui/design-system'
import { ActionsPlayerCommands } from './ActionsPlayer'
import { Dimensions, Image, Pressable } from 'react-native'
import { TrainingStorePlayer, useColorScheme } from '@Evolui/contexts'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { testImg } from '@Evolui/constants'
import { AlternativeTraining } from '@Evolui/api/training/type'
import { Dispatch, SetStateAction } from 'react'
import { useAtom } from 'jotai'
import { ExCounterType, appTotalRestTime } from '@Evolui/store/training/egerciciosCounter'
import CircleProgress from '@Evolui/components/animations/CircleProgress'

export const SheetPLayer = ({
  setAlertVisible,
  handleClose,
  handleReset,
  alternaticeActive,
  trainingData,
  updateExerciseStatus,
  setExCounterType,
  exCounterType,
}: {
  exCounterType: ExCounterType
  setExCounterType: Dispatch<SetStateAction<ExCounterType>>
  setAlertVisible: Dispatch<SetStateAction<boolean>>
  handleClose: () => void
  handleReset: () => void
  alternaticeActive: AlternativeTraining
  trainingData: TrainingStorePlayer
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void
}) => {
  const { colorScheme } = useColorScheme()

  const [totalRestTime] = useAtom(appTotalRestTime)
  const { height } = Dimensions.get('window')
  const handleBack = () => {
    setAlertVisible(true)
  }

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
                    <Text.Body style={{ textAlign: 'center' }}>{totalRestTime} segundos</Text.Body>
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
                      <Text.H1Bold color={switchColor(colorScheme, 'brand_primary_color')} fontSize={57}>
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
              !alternaticeActive.resource?.video &&
              !exCounterType?.isResting && (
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
            {!!alternaticeActive.resource?.video && !exCounterType?.isResting && (
              <VideoPlayer
                isPlay={exCounterType?.trainingIsPlay && !exCounterType?.isResting}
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
            onCallBack={handleClose}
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
