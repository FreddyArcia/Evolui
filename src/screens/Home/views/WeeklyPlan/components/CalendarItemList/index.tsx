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
import { ActionSheetIOS, Dimensions, Image } from 'react-native'
import { isEmpty } from 'lodash'
import { Training } from '@Evolui/api/firestore/plans/type'
import { internalStyles } from './styles'
import { useColorScheme } from '@Evolui/contexts'
import { KeyboardAwareScrollView as KeyboardAwareScroll } from 'react-native-keyboard-aware-scroll-view'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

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
  const { width } = Dimensions.get('window')
  const { goToFitnessViews } = useNavigateTo()

  const baseSize = width - 200
  const gapSize = 8
  const moveSize = baseSize + gapSize

  if (!Array.isArray(data) || isEmpty(data)) {
    return
  }

  const snapToOffsets = () => {
    if (data) {
      return data?.map((_i: any, index: number) => {
        return moveSize * (index + 1)
      })
    }
    return [moveSize]
  }

  const showActionSheet = (trainingUuid: string) => {
    const options = ['Ver treino', 'Retirar do plano', 'Cancelar']
    ActionSheetIOS.showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex: 2,
        userInterfaceStyle: 'light',
      },
      (buttonIndex) => {
        switch (buttonIndex) {
          case 0:
            goToFitnessViews({ subView: 'fitness', params: { training_uuid: trainingUuid } })
            break
          case 1:
            // Handle Delete Training
            console.log('Delete Training:', trainingUuid)
            break
          default:
            break
        }
      }
    )
  }

  return (
    <>
      <KeyboardAwareScroll
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        horizontal
        snapToAlignment="center"
        snapToOffsets={snapToOffsets()}
      >
        <Box style={{ gap: gapSize }} width={'100%'} flexDirection="row" px={8}>
          {data.map((training: Training, index: number) => (
            <Box key={index + 1} style={{ width: baseSize }}>
              <Pressable
                onPress={!training.is_done ? () => showActionSheet(training.uuid) : undefined}
              >
                <Row
                  style={[
                    internalStyles(colorScheme).cardSmall,
                    { minWidth: '100%', maxWidth: '100%', width: '100%' },
                  ]}
                >
                  <Column
                    style={{
                      display: 'flex',
                      height: '100%',
                      minWidth: 44,
                      maxWidth: 44,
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
                      flex: 3,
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
              </Pressable>
            </Box>
          ))}
        </Box>
      </KeyboardAwareScroll>
    </>
  )
}
