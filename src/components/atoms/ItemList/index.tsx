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
import { useState } from 'react'
import { TrainingStageType } from '@Evolui/api/training/type'

export const ItemList = ({
  onCallBack,
  isActiveItem,
  isActiveIcon,
  needArrowIcon,
  isCommandsPlayer,
  data,
}: {
  onCallBack?: () => void
  isActiveItem?: boolean
  isActiveIcon?: boolean
  needArrowIcon?: boolean
  isCommandsPlayer?: boolean
  data?: TrainingStageType
}) => {
  const { colorScheme } = useColorScheme()
  const [activeCountdown] = useState(false)

  return (
    <Pressable onPress={onCallBack}>
      <Row
        style={{ gap: 16 }}
        alignItems="center"
        justifyContent="space-between"
        backgroundColor={
          isActiveItem && !isCommandsPlayer
            ? switchColor(colorScheme, 'body_secondary_bg')
            : switchColor(colorScheme, 'body_primary_bg')
        }
        p={8}
      >
        <Column width="5/6">
          <Row alignItems="center" style={{ gap: 8 }}>
            <Column width={75} height={75} justifyContent="center" alignItems="center">
              {activeCountdown && (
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
                      3
                    </Text>
                  </Center>
                </Absolute>
              )}
              {data?.is_done && (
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
              <Box opacity={data?.is_done ? 0.5 : 1} width={'100%'} height={'100%'}>
                <Image
                  resizeMethod="resize"
                  resizeMode="cover"
                  source={data?.resource?.thumbnail ? { uri: data?.resource?.thumbnail } : testImg}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }}
                />
              </Box>
            </Column>
            <Column opacity={data?.is_done ? 0.7 : 1}>
              <Text.Body>{data?.title}</Text.Body>
              {isCommandsPlayer ? (
                <Box flexDirection="row" style={{ gap: 4 }}>
                  {data?.type === 'repeat' ? (
                    <Text.Caption>{data?.repeats_by_sets} reps</Text.Caption>
                  ) : (
                    <Text.Caption>{data?.time_by_sets} segundos</Text.Caption>
                  )}
                  <Text.Caption>•</Text.Caption>
                  <Text.Caption>{data?.sets} sets</Text.Caption>
                </Box>
              ) : (
                <Box flexDirection="row" style={{ gap: 4 }}>
                  <Text.Caption>{data?.sets} sets</Text.Caption>
                  <Text.Caption>•</Text.Caption>
                  {data?.type === 'repeat' ? (
                    <Text.Caption>{data?.repeats_by_sets} reps</Text.Caption>
                  ) : (
                    <Text.Caption>{data?.time_by_sets} segundos</Text.Caption>
                  )}
                </Box>
              )}
            </Column>
          </Row>
        </Column>
        {needArrowIcon && (
          <Column width="1/6" opacity={data?.is_done ? 0.5 : 1}>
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
