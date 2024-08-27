import { Absolute, Box, Text, switchColor } from '@Evolui/design-system'
import { ActionsPlayerCommands } from './ActionsPlayer'
import { Dimensions, Image, Pressable } from 'react-native'
import { TrainingStorePlayer, useColorScheme } from '@Evolui/contexts'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { testImg } from '@Evolui/constants'
import { AlternativeTraining } from '@Evolui/api/training/type'
import { Dispatch, SetStateAction, useState } from 'react'
import CircleProgress from '@Evolui/components/animations/CircleProgress'
import { useTrainingData } from '../hook'
import { useAtom } from 'jotai'
import { appEgerciciosCounterAtom } from '@Evolui/store/training/egerciciosCounter'

export const SheetPLayer = ({
  setAlertVisible,
  handleClose,
  handleReset,
  alternaticeActive,
  trainingData,
  updateExerciseStatus,
}: {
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
  const { itemActivated } = useTrainingData(trainingData)
  const [egerciciosCounterType] = useAtom(appEgerciciosCounterAtom)
  const { finished, toDo, isPlay } = egerciciosCounterType
  const { round } = itemActivated
  const [restTime, setRestTime] = useState(0)
  const { height } = Dimensions.get('window')
  const handleBack = () => {
    setAlertVisible(true)
  }

  return (
    <Box height={height}>
      {alternaticeActive && (
        <Box overflow="hidden" flex={1} maxHeight={height / 1.95} position="relative">
          <Box>
            {restTime! > 0 && (
              <Absolute
                zIndex={2}
                width={'100%'}
                height={'100%'}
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
                      {round?.rest_round} segundos
                    </Text.Body>
                  </Box>
                  <Box
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: 230,
                    }}
                  >
                    <CircleProgress
                      currentValue={1}
                      maxValue={1}
                      duration={restTime * 1000}
                      size={230}
                      strokeWidth={12}
                      progressColor="#3479F6"
                      backgroundColor="#ffffff"
                    />
                    <Absolute zIndex={2}>
                      <Text.H1Bold color={'#3479F6'} fontSize={57}>
                        {restTime}
                      </Text.H1Bold>
                    </Absolute>
                  </Box>
                </Box>
              </Absolute>
            )}
            <Absolute zIndex={20} top={16} left={16}>
              <Text.Caption>
                Ex. {finished} / {toDo}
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
                isPlay={isPlay}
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
            onCallBack={handleClose}
            handleReset={handleReset}
            trainingData={trainingData}
            updateExerciseStatus={updateExerciseStatus}
            variant="itemPlayer"
            setCallBackRestTime={setRestTime}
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
