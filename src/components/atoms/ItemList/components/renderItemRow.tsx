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


export const RenderItemRow = ({
  restTime,
  exercise,
  alternativeSelected,
  isCommandsPlayer,
  round
}: {
  restTime: any
  exercise: any
  alternativeSelected: any
  isCommandsPlayer: any
  round: any
}) => {
  const { colorScheme } = useColorScheme()
  return (
    <Row alignItems="center" style={{ gap: 8, width: '100%', flex: 1, height: 75 }}>
      <Column width={75} height={75} justifyContent="center" alignItems="center">
        {restTime! > 0 && (
          <Absolute zIndex={2} width={'100%'} height={'100%'}>
            <Center
              h={'100%'}
              style={{
                backgroundColor: addAlphaToColor(switchColor(colorScheme, 'btn_primary_bg'), 50),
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
      <Column opacity={exercise.is_done ? 0.7 : 1} style={{ flex: 1 }}>
        <Text.Body>{alternativeSelected.title}</Text.Body>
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
