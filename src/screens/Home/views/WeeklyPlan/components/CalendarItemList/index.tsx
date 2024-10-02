import { Box, Column, Row, Text } from '@Evolui/design-system'
import { CalendarItemListProps } from './type'
import { Image } from 'react-native'
import { isEmpty } from 'lodash'
import { Training } from '@Evolui/api/firestore/plans/type'
import { styles } from '../../../../styles'
import { useColorScheme } from '@Evolui/contexts'

export const CalendarItemList = ({
  data,
  style,
  styleText,
  children,
  variant,
  disabled,
  onPress,
  onLongPressCallBack,
}: CalendarItemListProps) => {
  const { colorScheme } = useColorScheme()

  if (!Array.isArray(data) || isEmpty(data)) {
    return
  }

  console.log(data)

  return (
    <Row style={{ gap: 8, justifyContent: 'center', alignItems: 'center' }}>
      {data.map((training) => (
        <Box
          key={training.uuid}
          style={[
            styles(colorScheme).card,
            {
              display: 'flex',
              width: 178,
              height: 44,
              paddingRight: 4,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              flexShrink: 0,
              borderRadius: 4,
            },
          ]}
        >
          <Row>
            <Column
              style={{
                display: 'flex',
                height: '100%',
                width: 44,
                paddingRight: 4,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                flex: 1,
              }}
            >
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={{ uri: training.image }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Column>
            <Column
              style={{
                display: 'flex',
                height: '100%',
                paddingRight: 4,
                justifyContent: 'center',
                gap: 8,
                flex: 2,
                borderRadius: 4,
              }}
            >
              <Text numberOfLines={1} 
              style={{
                overflow: 'hidden',
                fontSize: 11
              }}>{training.title}</Text>
            </Column>
          </Row>
        </Box>
      ))}
    </Row>
  )
}
