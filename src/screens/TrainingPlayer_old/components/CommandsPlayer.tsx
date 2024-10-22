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
import { useEffect, useState } from 'react'

export const CommandsPlayer = ({
  exCounterType,
  variant,
  handlePlayer,
  toAlternatives,
  toAdditionalInfo,
}: CommandsPlayerProps) => {
  const { colorScheme } = useColorScheme()
  const { finished, isResting, trainingIsPlay } = exCounterType
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (loading) {
      setTimeout(() => {
        setLoading(false)
      }, 200)
    }
  }, [loading])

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
                  size={24}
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
            disabled={finished === 1 || loading}
            style={(loading || finished === 1) && { pointerEvents: 'none' }}
            onPress={() => {
              setLoading(true)
              isResting ? handlePlayer('back-rest') : handlePlayer('back')
            }}
          >
            <Box p={8} borderRadius={60}>
              <Icon
                name="skip-back-fill"
                size={variant === 'listPlayer' ? 32 : 36}
                color={
                  finished === 1
                    ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'), 20)
                    : switchColor(colorScheme, 'btn_secondary_text')
                }
              />
            </Box>
          </Pressable>
          <Pressable
            disabled={loading}
            style={loading && { pointerEvents: 'none' }}
            onPress={() => {
              handlePlayer(trainingIsPlay ? 'pause' : 'play')
            }}
          >
            <Box p={8} borderRadius={60}>
              {trainingIsPlay ? (
                <Icon
                  name="pause-mini-fill"
                  size={variant === 'listPlayer' ? 32 : 36}
                  color={
                    loading
                      ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'))
                      : switchColor(colorScheme, 'btn_secondary_text')
                  }
                />
              ) : (
                <Icon
                  name="play-mini-fill"
                  size={variant === 'listPlayer' ? 32 : 36}
                  color={
                    loading
                      ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'))
                      : switchColor(colorScheme, 'btn_secondary_text')
                  }
                />
              )}
            </Box>
          </Pressable>
          <Pressable
            disabled={loading}
            style={(loading || finished === 0) && { pointerEvents: 'none' }}
            onPress={() => {
              setLoading(true)
              isResting ? handlePlayer('forward-rest') : handlePlayer('forward')
            }}
          >
            <Box p={8} borderRadius={60}>
              <Icon
                name="skip-forward-fill"
                size={variant === 'listPlayer' ? 32 : 36}
                color={
                  loading
                    ? addAlphaToColor(switchColor(colorScheme, 'btn_secondary_text'))
                    : switchColor(colorScheme, 'btn_secondary_text')
                }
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
                  size={24}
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
