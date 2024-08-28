import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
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
import { ActionsPlayerVariants } from '@Evolui/screens/TrainingPlayer/components'
import { useAtom } from 'jotai'
import {
  ExCounterType,
  appTotalRestTime,
} from '@Evolui/store/training/egerciciosCounter'
import { AlternativeTraining, Exercise, RoundTraining } from '@Evolui/api/training/type'
import CircleProgress from '@Evolui/components/animations/CircleProgress'

export const RenderItemRow = ({
  exercise,
  alternativeSelected,
  isCommandsPlayer,
  round,
  variant,
  exCounterType,
}: {
  variant?: ActionsPlayerVariants
  exercise: Exercise
  alternativeSelected: AlternativeTraining
  isCommandsPlayer: boolean
  round: RoundTraining
  exCounterType?: ExCounterType
}) => {
  const { colorScheme } = useColorScheme()
  const [totalRestTime] = useAtom(appTotalRestTime)

  return (
    <Row alignItems="center" style={{ gap: 8, width: '100%', flex: 1, height: 75 }}>
      <Column width={75} height={75} justifyContent="center" alignItems="center">
        {exCounterType?.isResting && isCommandsPlayer && (
          <Absolute zIndex={2} width={75} height={75}>
            <Center
              style={{
                backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
                borderRadius: 12,
              }}
            >
              <Box style={{ marginTop: 6, marginBottom: 6 }}>
                <CircleProgress
                  currentValue={totalRestTime}
                  maxValue={totalRestTime}
                  duration={totalRestTime * 1000}
                  size={63}
                  strokeWidth={4}
                  progressColor="#3479F6"
                  backgroundColor="#ffffff"
                />
                {/* <Box style={{ width: '100%', height: '100%' }}>
                  <CircleProgressLottie
                    currentValue={100}
                    maxValue={100}
                    duration={totalRestTime}
                    size={125}
                  />
                </Box> */}
              </Box>
              <Absolute zIndex={2} width={'100%'} height={'100%'}>
                <Center height={'100%'}>
                  <Text.BodyBold color={'#3479F6'}>{exCounterType?.restTime!}</Text.BodyBold>
                </Center>
              </Absolute>
            </Center>
          </Absolute>
        )}
        {exercise.is_done && (
          <Absolute zIndex={2} width={'100%'} height={'100%'}>
            <Center
              h={'100%'}
              style={{
                backgroundColor: addAlphaToColor(switchColor(colorScheme, 'body_contrast_bg'), 30),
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
        <Box
          opacity={exercise?.is_done ? 0.5 : 1}
          width={'100%'}
          height={'100%'}
          alignItems="center"
          style={{ borderRadius: 12, overflow: 'hidden' }}
        >
          <Image
            resizeMethod="resize"
            resizeMode="cover"
            source={
              alternativeSelected.resource?.thumbnail
                ? { uri: alternativeSelected.resource?.thumbnail }
                : testImg
            }
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
      </Column>
      <Column opacity={exercise.is_done ? 0.7 : 1} style={{ flex: 1 }}>
        {variant === 'itemPlayer' && <Text.Small>A seguir</Text.Small>}
        {variant === 'itemPlayer' ? (
          <Text.BodyBold>{alternativeSelected.title}</Text.BodyBold>
        ) : (
          <Text.Body>{alternativeSelected.title}</Text.Body>
        )}
        {isCommandsPlayer ? (
          <Box flexDirection="row" style={{ gap: 4 }}>
            {alternativeSelected?.type === 'repeat' ? (
              <Text.Caption>{alternativeSelected.repeats_by_sets} reps</Text.Caption>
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
              <Text.Caption>
                {alternativeSelected.repeats_by_sets} reps {alternativeSelected.info}
              </Text.Caption>
            ) : (
              <Text.Caption>{alternativeSelected.time_by_sets} segundos</Text.Caption>
            )}
          </Box>
        )}
      </Column>
    </Row>
  )
}
