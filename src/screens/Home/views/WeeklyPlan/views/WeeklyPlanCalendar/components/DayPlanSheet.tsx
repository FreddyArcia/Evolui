import { ButtonAtom } from '@Evolui/components/atoms'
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
} from '@Evolui/design-system'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { SafeAreaView, Image } from 'react-native'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { Text } from '@Evolui/design-system'
import { CurrenViewType } from '@Evolui/screens/TrainingCalendar/component/type'
import { DayData, Training } from '@Evolui/api/firestore/plans/type'
import { internalStyles } from '../../../components/CalendarItemList/styles'
import { useColorScheme } from '@Evolui/contexts'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

interface DayPlanSheetProps {
  onSave: (selectedTime: string) => void
  bottomRef: React.RefObject<BottomSheetModalMethods>
  notificationAlert: string | null
  trainings: Training[]
  currentView: CurrenViewType
  setCurrentView: Dispatch<SetStateAction<CurrenViewType>>
  dayData: DayData | undefined
}

export const DayPlanSheet: React.FC<DayPlanSheetProps> = ({
  onSave,
  bottomRef,
  notificationAlert,
  trainings,
  setCurrentView,
  dayData,
  currentView,
}) => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  const parseTime = (time: string | null) => {
    if (!time) {
      return new Date()
    }

    const [hours, minutes] = time.split(':').map(Number)
    const date = new Date()
    date.setHours(hours)
    date.setMinutes(minutes)
    date.setSeconds(0)
    return date
  }

  const [date, setDate] = useState<Date>(parseTime(notificationAlert))
  const [selectedTime, setSelectedTime] = useState(notificationAlert || '')

  useEffect(() => {
    if (notificationAlert) {
      const newDate = parseTime(notificationAlert)
      setDate(newDate)
      setSelectedTime(notificationAlert || '')
    }
  }, [notificationAlert])

  const onChange = (event: DateTimePickerEvent, selectedDate: Date | undefined) => {
    if (selectedDate) {
      const selectedHours = selectedDate.getHours()
      const selectedMinutes = selectedDate.getMinutes()

      setSelectedTime(
        `${selectedHours}:${selectedMinutes < 10 ? `0${selectedMinutes}` : selectedMinutes}`
      )
      setDate(selectedDate)
    }
  }

  const handleSave = (): void => {
    if (selectedTime) {
      onSave(selectedTime)
    }

    if (bottomRef.current) {
      bottomRef.current.snapToPosition(-1)
    }
  }

  const handleSaveNotification = (): void => {
    if (selectedTime) {
      onSave(selectedTime)
    }
    setCurrentView('training-selection')
  }

  const handleNavigation = (uuid: string): void => {
    if (bottomRef.current) {
      bottomRef.current.snapToPosition(-1)
    }
    goToFitnessViews({ subView: 'fitness', params: { training_uuid: uuid } })
  }

  if (currentView === 'training-selection') {
    return (
      <SafeAreaView>
        <Box style={{ gap: 24, paddingBottom: 48, paddingHorizontal: 16 }}>
          <Box
            style={{
              display: 'flex',
              flexDirection: 'column',
              paddingVertical: 12,
              alignItems: 'flex-start',
              alignSelf: 'stretch',
              gap: 20,
            }}
          >
            <Box style={{ gap: 20 }}>
              {dayData &&
                dayData.filteredData &&
                dayData.filteredData.trainings?.map((training, index) => (
                  <Box
                    key={index + 1}
                    style={{ display: 'flex', paddingRight: 4, alignItems: 'center', gap: 8 }}
                  >
                    <Pressable
                      onPress={
                        !training.is_done ? () => handleNavigation(training.uuid) : undefined
                      }
                    >
                      <Row
                        style={[
                          internalStyles(colorScheme).cardMedium,
                          { minWidth: '100%', maxWidth: '100%', width: '100%' },
                        ]}
                      >
                        <Column
                          style={{
                            display: 'flex',
                            height: '100%',
                            minWidth: 60,
                            maxWidth: 60,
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
          </Box>
          <ButtonAtom
            onPress={handleSave}
            style={{
              display: 'flex',
              alignSelf: 'stretch',
              paddingVertical: 8,
              paddingHorizontal: 32,
              gap: 32,
            }}
            styleText={{ fontSize: 18 }}
          >
            Guardar
          </ButtonAtom>
        </Box>
      </SafeAreaView>
    )
  }

  if (currentView === 'notification-scheduling') {
    return (
      <SafeAreaView>
        <Box style={{ gap: 24, paddingBottom: 48, paddingHorizontal: 16 }}>
          <Box
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignSelf: 'stretch',
            }}
          >
            <Text textAlign="center">
              {dayData?.dateInfo.day}/{dayData?.dateInfo.month}/{dayData?.dateInfo.year}
            </Text>
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="time"
              is24Hour={true}
              onChange={onChange}
              display="spinner"
              textColor="#3C3C4399"
            />
          </Box>
          <ButtonAtom
            onPress={handleSaveNotification}
            style={{
              display: 'flex',
              alignSelf: 'stretch',
              paddingVertical: 8,
              paddingHorizontal: 32,
              gap: 32,
            }}
            styleText={{ fontSize: 18 }}
          >
            Guardar
          </ButtonAtom>
        </Box>
      </SafeAreaView>
    )
  }
}
