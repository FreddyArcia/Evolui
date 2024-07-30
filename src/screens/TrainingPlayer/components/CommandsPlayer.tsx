import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Pressable, Row, switchColor } from '@Evolui/design-system'
import { CommandsPlayerProps } from './type'

export const CommandsPlayer = ({
  variant,
  isPlay,
  handlePlayer,
  isResting,
  toAlternatives,
  toAdditionalInfo,
}: CommandsPlayerProps) => {
  const { colorScheme } = useColorScheme()

  return (
    <Row
      justifyContent="space-between"
      alignItems="center"
      px={20}
      py={variant === 'listPlayer' ? 4 : 8}
    >
      <Column>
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
      </Column>
      <Column>
        <Row justifyContent="space-between" alignItems="center" style={{ gap: 8 }}>
          <Pressable
            disabled={isResting}
            onPress={() => {
              handlePlayer('back')
            }}
          >
            <Box p={6} borderRadius={60}>
              <Icon
                name="skip-back-fill"
                size={variant === 'listPlayer' ? 25 : 30}
                color={switchColor(colorScheme, 'btn_secondary_text')}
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
            onPress={() => {
              handlePlayer('forward')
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
      </Column>
    </Row>
  )
}
