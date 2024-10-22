import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { useState } from 'react'
import { ButtonAtom } from '../button'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { ExercisesData } from '@Evolui/api/strapi/exercises/type'

export const ItemList2Actions = ({
  onCallBack,
  onOpenAction,
  isActiveItem,
  isActiveIcon,
  round,
  alternative,
}: {
  round?: Partial<SetData>
  onCallBack?: () => void
  onOpenAction?: () => void
  isActiveItem?: boolean
  isActiveIcon?: boolean
  alternative: ExercisesData & {
    is_selected: boolean
  }
}) => {
  const { colorScheme } = useColorScheme()
  const [activeCountdown] = useState(false)

  
  if (!alternative) {
    return
  }
  
  const thumbnail = alternative.Main_exercise.data?.attributes.Thumbnail.data?.attributes.url

  return (
    <Row
      style={{ gap: 4, width: '100%' }}
      alignItems="stretch"
      justifyContent="space-between"
      backgroundColor={
        isActiveItem
          ? switchColor(colorScheme, 'tab_secondary_bg')
          : switchColor(colorScheme, 'body_primary_bg')
      }
      p={8}
    >
      <Column style={{ flex: 1 }} alignItems="stretch">
        <ButtonAtom
          onPress={onCallBack}
          variant="link"
          style={{
            borderRadius: 12,
            overflow: 'hidden',
            flex: 1,
            display: 'flex',
          }}
        >
          <Row alignItems="center" style={{ gap: 8, width: '100%', flex: 1 }}>
            <Column>
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={thumbnail ? { uri: thumbnail } : testImg}
                style={{ width: 75, height: 75, objectFit: 'cover', borderRadius: 12 }}
              />
            </Column>
            <Column style={{ gap: 8, width: '100%', flex: 1 }}>
              <Text.Body>{alternative.Main_exercise.data?.attributes.Name}</Text.Body>

              <Box flexDirection="row" style={{ gap: 4 }}>
                <Text.Caption>{round?.sets} sets</Text.Caption>
                <Text.Caption>•</Text.Caption>
                <Text.Caption>
                  {alternative.repeats_by_sets}{' '}
                  {alternative?.Type === 'Repeat' ? 'reps' : 'segundos'}
                </Text.Caption>
              </Box>
            </Column>
          </Row>
        </ButtonAtom>
      </Column>
      <Column width={40} opacity={1} style={{ justifyContent: 'center' }}>
        <ButtonAtom
          onPress={onOpenAction}
          variant="link"
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            height: 75,
            width: '100%',
            borderRadius: 12,

            alignItems: 'center',
          }}
        >
          {isActiveIcon ? (
            <Icon name="arrow-up-s-line" size={20} />
          ) : (
            <Icon name="arrow-down-s-line" size={20} />
          )}
        </ButtonAtom>
      </Column>
    </Row>
  )
}
