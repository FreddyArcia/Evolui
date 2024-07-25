import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Pressable, Row, switchColor } from '@Evolui/design-system'
import { ActionsPlayer } from '../type'

import { useCallback } from 'react'
import { router } from 'expo-router'
import { ActionsPlayerVariants } from './ActionsPlayer'

export const CommandsPlayer = ({
  variant,
  isPlay,
  handlePlayer,
  isResting,
}: {
  variant: ActionsPlayerVariants
  isPlay: boolean
  handlePlayer: (action: ActionsPlayer) => void
  isResting: boolean
  handleReset: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const navigateToAlternatives = useCallback(() => {
    router.navigate({
      pathname: 'training/exercise-alternatives',
    })
  }, [])
  const navigateToAdditionalInfo = useCallback(() => {
    router.navigate({
      pathname: 'training/exercise-aditional_info',
    })
  }, [])
  return (
    <Row
      justifyContent="space-between"
      alignItems="center"
      px={20}
      py={variant === 'listPlayer' ? 4 : 8}
    >
      <Column>
        <Pressable onPress={navigateToAlternatives} style={{ opacity: 0.7 }}>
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
        <Pressable disabled={isResting} onPress={navigateToAdditionalInfo} style={{ opacity: 0.7 }}>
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
