import { useColorScheme } from '@Evolui/contexts'
import {
  Absolute,
  Box,
  Center,
  Column,
  Icon,
  Row,
  Text,
  addAlphaToColor,
  switchColor,
} from '@Evolui/design-system'
import { Image, Pressable } from 'react-native'
import { testImg } from '@Evolui/constants'
import { useContext, useMemo, useState } from 'react'
import { AlternativeTraining, Exercise, RoundTraining } from '@Evolui/api/training/typeV2'
import { useCurrentTrainingState } from '@Evolui/screens/TrainingPlayer/hook/useCurrentTrainingState'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useAtom } from 'jotai'
import { isTrainingStateAtom } from '@Evolui/store/training'

export const ItemList = ({
  onCallBack,
  isActiveIcon,
  needArrowIcon,
  isCommandsPlayer,
  round,
  exercise,
  restTime,
}: {
  round?: RoundTraining
  onCallBack?: () => void
  isActiveIcon?: boolean
  needArrowIcon?: boolean
  isCommandsPlayer?: boolean
  exercise: Exercise
  restTime?: number
}) => {
  const { colorScheme } = useColorScheme()
  const [activeCountdown] = useState(false)

  const alternativeSelected: AlternativeTraining | undefined = useMemo(
    () => exercise.alternative?.find((item) => item.is_selected),
    [exercise.alternative]
  );

  if (!alternativeSelected) {
    return
  }

  const { trainingData } = useContext(TrainingContext)

  if (!trainingData) {
    return
  }

  const trainingState = useCurrentTrainingState(trainingData);

  const currentExercise = trainingState ? trainingState.currentExercise : null;
  
  const isActiveItem = useMemo(
    () => exercise === currentExercise,
    [exercise, currentExercise]
  );
  
  const [isTraining] = useAtom(isTrainingStateAtom);

  return (
    <Pressable onPress={onCallBack}>
      <Row
        style={{ gap: 16 }}
        alignItems="center"
        justifyContent="space-between"
        backgroundColor={
          isActiveItem && !isCommandsPlayer && isTraining
            ? switchColor(colorScheme, 'body_secondary_bg')
            : switchColor(colorScheme, 'body_primary_bg')
        }
        p={8}
      >
        <Column width="5/6">
          <Row alignItems="center" style={{ gap: 8 }}>
            <Column width={75} height={75} justifyContent="center" alignItems="center">
              {restTime! > 0 && (
                <Absolute zIndex={2} width={'100%'} height={'100%'}>
                  <Center
                    h={'100%'}
                    style={{
                      backgroundColor: addAlphaToColor(
                        switchColor(colorScheme, 'btn_primary_bg'),
                        50
                      ),
                      borderRadius: 12,
                    }}
                  >
                    <Text
                      fontSize={20}
                      fontWeight={500}
                      color={switchColor(colorScheme, 'btn_primary_text')}
                    >
                      {restTime}
                    </Text>
                  </Center>
                </Absolute>
              )}
              {exercise.is_done && (
                <Absolute zIndex={2} width={'100%'} height={'100%'}>
                  <Center
                    h={'100%'}
                    style={{
                      backgroundColor: addAlphaToColor(
                        switchColor(colorScheme, 'body_contrast_bg'),
                        30
                      ),
                      borderRadius: 12,
                    }}
                  >
                    <Icon
                      size={20}
                      name="check-fill"
                      color={switchColor(colorScheme, 'body_primary_bg')}
                    />
                  </Center>
                </Absolute>
              )}
              <Box opacity={exercise?.is_done ? 0.5 : 1} width={'100%'} height={'100%'}>
                <Image
                  resizeMethod="resize"
                  resizeMode="cover"
                  source={
                    alternativeSelected.resource?.thumbnail
                      ? { uri: alternativeSelected.resource?.thumbnail }
                      : testImg
                  }
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }}
                />
              </Box>
            </Column>
            <Column opacity={exercise.is_done ? 0.7 : 1}>
              <Text.Body>{alternativeSelected.title}</Text.Body>
              {isCommandsPlayer ? (
                <Box flexDirection="row" style={{ gap: 4 }}>
                  {alternativeSelected?.type === 'repeat' ? (
                    <Text.Caption>{alternativeSelected.repeats_by_sets}</Text.Caption>
                  ) : (
                    <Text.Caption>{alternativeSelected.time_by_sets} segundos</Text.Caption>
                  )}
                  <Text.Caption>•</Text.Caption>
                  <Text.Caption>
                    sets {round?.sets_done! + 1}/{round?.sets}
                  </Text.Caption>
                </Box>
              ) : (
                <Box flexDirection="row" style={{ gap: 4 }}>
                  <Text.Caption>{round?.sets} sets</Text.Caption>
                  <Text.Caption>•</Text.Caption>
                  {alternativeSelected?.type === 'repeat' ? (
                    <Text.Caption>{alternativeSelected.repeats_by_sets}</Text.Caption>
                  ) : (
                    <Text.Caption>{alternativeSelected.time_by_sets} segundos</Text.Caption>
                  )}
                </Box>
              )}
            </Column>
          </Row>
        </Column>
        {needArrowIcon && (
          <Column width="1/6" opacity={exercise.is_done ? 0.5 : 1}>
            {isActiveIcon ? (
              <Icon name="arrow-up-s-line" size={20} />
            ) : (
              <Icon name="arrow-down-s-line" size={20} />
            )}
          </Column>
        )}
      </Row>
    </Pressable>
  )
}
