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

export const CommandsPlayer = ({
  exCounterType,
  variant,
  handlePlayer,
  toAlternatives,
  toAdditionalInfo,
}: CommandsPlayerProps) => {
  const { colorScheme } = useColorScheme()
  const { finished, isResting, trainingIsPlay } = exCounterType

  return (
    <Row
      justifyContent="space-between"
      alignItems="center"
      px={20}
      py={variant === 'listPlayer' ? 4 : 8}
      pb={!isResting ? 0 : 30}
    >
      <Column>
        {!isResting && (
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
            disabled={finished === 0}
            style={finished === 0 && { pointerEvents: 'none' }}
            onPress={() => {
              isResting ? handlePlayer('back-rest') : handlePlayer('back')
            }}
          >
            <Box p={6} borderRadius={60}>
              <Icon
                name="skip-back-fill"
                size={variant === 'listPlayer' ? 25 : 30}
                color={
                  finished === 0
                    ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'), 20)
                    : switchColor(colorScheme, 'btn_secondary_text')
                }
              />
            </Box>
          </Pressable>
          <Pressable
            disabled={isResting}
            onPress={() => {
              handlePlayer(trainingIsPlay ? 'pause' : 'play')
            }}
          >
            <Box p={6} borderRadius={60}>
              {trainingIsPlay ? (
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
            onPress={() => {
              isResting ? handlePlayer('forward-rest') : handlePlayer('forward')
            }}
          >
            <Box p={6} borderRadius={60}>
              <Icon
                name="skip-forward-fill"
                size={variant === 'listPlayer' ? 25 : 30}
                color={switchColor(colorScheme, 'btn_secondary_text')}
              />
            </Box>
          </Pressable>
        </Row>
      </Column>
      <Column>
        {!isResting && (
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
