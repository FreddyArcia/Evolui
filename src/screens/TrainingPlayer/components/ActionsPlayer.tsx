import {
  Absolute,
  Box,
  Column,
  GradientBox,
  Icon,
  Row,
  addAlphaToColor,
  shadows,
  switchColor,
} from '@Evolui/design-system'
import { Pressable } from 'react-native'
import { useColorScheme } from '@Evolui/contexts'
import { useState } from 'react'
import { ItemList } from '@Evolui/components/atoms/ItemList'

export const ActionsPlayer = () => {
  const { colorScheme } = useColorScheme()
  const [isPlay, setIsPlay] = useState(false)
  const handlePlayer = () => {
    setIsPlay(!isPlay)
  }
  return (
    <Box width={'100%'}>
      <Box width={'100%'} zIndex={1} px={20}>
        <Box
          style={{
            overflow: 'hidden',
            borderRadius: 12,
            borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderWidth: 1,
          }}
          {...shadows['3']}
          width={'100%'}
          height={160}
          py={4}
        >
          <ItemList />
          <Row justifyContent="space-between" alignItems="center" px={36} py={8}>
            <Column>
              <Pressable onPress={() => {}} style={{ opacity: 0.7 }}>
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
              <Row justifyContent="space-between" alignItems="center" style={{ gap: 11 }}>
                <Pressable onPress={() => {}}>
                  <Box p={6} borderRadius={60}>
                    <Icon
                      name="skip-back-fill"
                      size={30}
                      color={switchColor(colorScheme, 'btn_secondary_text')}
                    />
                  </Box>
                </Pressable>
                <Pressable onPress={handlePlayer}>
                  <Box p={6} borderRadius={60}>
                    {isPlay ? (
                      <Icon
                        name="pause-mini-fill"
                        size={30}
                        color={switchColor(colorScheme, 'btn_secondary_text')}
                      />
                    ) : (
                      <Icon
                        name="play-mini-fill"
                        size={30}
                        color={switchColor(colorScheme, 'btn_secondary_text')}
                      />
                    )}
                  </Box>
                </Pressable>
                <Pressable onPress={() => {}}>
                  <Box p={6} borderRadius={60}>
                    <Icon
                      name="skip-forward-fill"
                      size={30}
                      color={switchColor(colorScheme, 'btn_secondary_text')}
                    />
                  </Box>
                </Pressable>
              </Row>
            </Column>
            <Column>
              <Pressable onPress={() => {}} style={{ opacity: 0.7 }}>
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
        </Box>
      </Box>
      <Absolute zIndex={0} bottom={-16} left={0} height={'120%'} width={'100%'}>
        <GradientBox
          height={'100%'}
          width={'100%'}
          colors={[
            addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
            addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg')),
          ]}
          
        />
      </Absolute>
    </Box>
  )
}
