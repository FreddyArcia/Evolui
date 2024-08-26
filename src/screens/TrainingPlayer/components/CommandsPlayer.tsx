import { useColorScheme } from '@Evolui/contexts'
import {
  Box,
  Column,
  Icon,
  Pressable,
  Row,
  addAlphaToColor,
  switchColor,
} from '@Evolui/design-system'
import { CommandsPlayerProps } from './type'
import { useAtom } from 'jotai'
import { appEgerciciosCounterAtom } from '@Evolui/store/training/egerciciosCounter'

export const CommandsPlayer = ({
  variant,
  isPlay,
  handlePlayer,
  isResting,
  toAlternatives,
  toAdditionalInfo,
  restTime,
}: CommandsPlayerProps) => {
  const { colorScheme } = useColorScheme()
  const [egerciciosCounterType] = useAtom(appEgerciciosCounterAtom)
  const {finished} = egerciciosCounterType
  return (
    <Row
      justifyContent="space-between"
      alignItems="center"
      px={20}
      py={variant === 'listPlayer' ? 4 : 8}
      pb={restTime! === 0 ? 0 : 30}
    >
      <Column>
        {restTime! === 0 && (
          <Pressable onPress={toAlternatives} style={{ opacity: 0.7 }}>
            <Box px={6}>
              <Box
                p={8}
                borderRadius={60}
                backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
              >
                <Icon
                  name="arrow-left-right-line"
                  size={20}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              </Box>
            </Box>
          </Pressable>
        )}
      </Column>
      <Column>
        <Row justifyContent="space-between" alignItems="center" style={{ gap: 8 }}>
          <Pressable
            disabled={isResting || finished === 0}
            style={restTime! > 0 && { pointerEvents: 'none' }}
            onPress={() => {
              restTime! === 0 && handlePlayer('back')
            }}
          >
            <Box p={6} borderRadius={60}>
              <Icon
                name="skip-back-fill"
                size={variant === 'listPlayer' ? 25 : 30}
                color={
                  restTime! > 0 || finished === 0
                    ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'), 20)
                    : switchColor(colorScheme, 'btn_secondary_text')
                }
              />
            </Box>
          </Pressable>
          <Pressable
            disabled={isResting}
            onPress={() => {
              handlePlayer(isPlay ? 'pause' : 'play')
            }}
          >
            <Box p={6} borderRadius={60}>
              {isPlay ? (
                <Icon
                  name="pause-mini-fill"
                  size={variant === 'listPlayer' ? 25 : 30}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              ) : (
                <Icon
                  name="play-mini-fill"
                  size={variant === 'listPlayer' ? 25 : 30}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              )}
            </Box>
          </Pressable>
          <Pressable
            disabled={isResting}
            style={restTime! > 0 && { pointerEvents: 'none' }}
            onPress={() => {
              restTime! === 0 && handlePlayer('forward')
            }}
          >
            <Box p={6} borderRadius={60}>
              <Icon
                name="skip-forward-fill"
                size={variant === 'listPlayer' ? 25 : 30}
                color={
                  restTime! > 0
                    ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'), 20)
                    : switchColor(colorScheme, 'btn_secondary_text')
                }
              />
            </Box>
          </Pressable>
        </Row>
      </Column>
      <Column>
        {restTime! === 0 && (
          <Pressable disabled={isResting} onPress={toAdditionalInfo} style={{ opacity: 0.7 }}>
            <Box px={6}>
              <Box
                p={8}
                borderRadius={60}
                backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
              >
                <Icon
                  name="weights-fill"
                  size={20}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              </Box>
            </Box>
          </Pressable>
        )}
      </Column>
    </Row>
  )
}
