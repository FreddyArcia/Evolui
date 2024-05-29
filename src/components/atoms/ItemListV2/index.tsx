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
import { useMemo, useState } from 'react'
import { AlternativeTraining, Exercise, RoundTraining } from '@Evolui/api/training/typeV2'

export const ItemListV2 = ({
  onCallBack,
  isActiveItem,
  isActiveIcon,
  round,
  alternative,
}: {
  round?: RoundTraining
  onCallBack?: () => void
  isActiveItem?: boolean
  isActiveIcon?: boolean
  alternative: AlternativeTraining
}) => {
  const { colorScheme } = useColorScheme()
  const [activeCountdown] = useState(false)

  if (!alternative) {
    return
  }

  return (
    <Pressable onPress={onCallBack}>
      <Row
        style={{ gap: 16 }}
        alignItems="center"
        justifyContent="space-between"
        backgroundColor={
          isActiveItem
            ? switchColor(colorScheme, 'body_secondary_bg')
            : switchColor(colorScheme, 'body_primary_bg')
        }
        p={8}
      >
        <Column width="5/6">
          <Row alignItems="center" style={{ gap: 8 }}>
            <Column width={75} height={75} justifyContent="center" alignItems="center">
              <Box opacity={1} width={'100%'} height={'100%'}>
                <Image
                  resizeMethod="resize"
                  resizeMode="cover"
                  source={
                    alternative.resource?.thumbnail
                      ? { uri: alternative.resource?.thumbnail }
                      : testImg
                  }
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }}
                />
              </Box>
            </Column>
            <Column opacity={1}>
              <Text.Body>{alternative.title}</Text.Body>

              <Box flexDirection="row" style={{ gap: 4 }}>
                <Text.Caption>{round?.sets} sets</Text.Caption>
                <Text.Caption>•</Text.Caption>
                {alternative?.type === 'repeat' ? (
                  <Text.Caption>{alternative.repeats_by_sets}</Text.Caption>
                ) : (
                  <Text.Caption>{alternative.time_by_sets} segundos</Text.Caption>
                )}
              </Box>
            </Column>
          </Row>
        </Column>
        <Column width="1/6" opacity={1}>
          {isActiveIcon ? (
            <Icon name="arrow-up-s-line" size={20} />
          ) : (
            <Icon name="arrow-down-s-line" size={20} />
          )}
        </Column>
      </Row>
    </Pressable>
  )
}
