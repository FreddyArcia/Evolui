import { Absolute, Box, Text } from '@Evolui/design-system'
import { ActionsPlayerCommands } from './ActionsPlayer'
import { Dimensions, Image } from 'react-native'
import { TrainingStorePlayer } from '@Evolui/contexts'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { testImg } from '@Evolui/constants'
import { AlternativeTraining } from '@Evolui/api/training/type'

export const SheetPLayer = ({
  handleClose,
  handleReset,
  alternaticeActive,
  trainingData,
  totalExercises,
  completedExercises,
  updateExerciseStatus
}: {
  handleClose: () => void
  handleReset: () => void
  alternaticeActive: AlternativeTraining
  trainingData: TrainingStorePlayer
  totalExercises: number
  completedExercises: number
  updateExerciseStatus: (exerciseIndex: number, roundIndex: number, stageIndex: number, is_done: boolean) => void
}) => {
  const { height } = Dimensions.get('window')

  return (
    <Box height={height}>
      {alternaticeActive && (
        <Box overflow="hidden" flex={1} maxHeight={height / 1.9} position="relative">
          <Absolute zIndex={20} top={16} left={16}>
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
}
