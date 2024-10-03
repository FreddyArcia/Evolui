import {
  Absolute,
  addAlphaToColor,
  Box,
  Center,
  Column,
  Icon,
  Pressable,
  Row,
  switchColor,
  Text,
} from '@Evolui/design-system'
import { CalendarItemListProps } from './type'
import { ActionSheetIOS, Image } from 'react-native'
import { isEmpty } from 'lodash'
import { Training } from '@Evolui/api/firestore/plans/type'
import { styles } from '../../../../styles'
import { useColorScheme } from '@Evolui/contexts'
import { useActionSheet } from '@expo/react-native-action-sheet'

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
      {data.map((training, index) => (
        <Pressable key={training.uuid} onPress={() => onPress && onPress(index)} style={{ borderWidth: 1, borderColor: 'red' }}>
          <Box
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
                position: 'relative',
              },
            ]}
          >
            <Row>
              <Column
                style={{
                  display: 'flex',
                  height: '100%',
                  width: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  flex: 1,
                  position: 'relative',
                  borderTopLeftRadius: 4,
                  borderBottomLeftRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <Image
                  resizeMethod="resize"
                  resizeMode="cover"
                  source={{ uri: training.image }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {training.is_done && (
                  <Absolute zIndex={2} width={'100%'} height={'100%'}>
                    <Center
                      h={'100%'}
                      style={{
                        backgroundColor: addAlphaToColor(
                          switchColor(colorScheme, 'body_contrast_bg'),
                          30
                        ),
                        borderBottomLeftRadius: 4,
                        borderTopLeftRadius: 4,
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
              </Column>
              <Column
                style={{
                  display: 'flex',
                  height: '100%',
                  paddingHorizontal: 4,
                  justifyContent: 'center',
                  gap: 8,
                  flex: 2,
                  borderRadius: 4,
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{
                    overflow: 'hidden',
                    fontSize: 11,
                  }}
                >
                  {training.title}
                </Text>
              </Column>
            </Row>
          </Box>
        </Pressable>
      ))}
    </Row>
  )
}
