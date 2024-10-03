import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import {
  Absolute,
  addAlphaToColor,
  Box,
  Center,
  Column,
  Icon,
  Row,
  switchColor,
} from '@Evolui/design-system'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { SafeAreaView, Image } from 'react-native'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { Text } from '@Evolui/design-system'
import { CurrenViewType } from '@Evolui/screens/TrainingCalendar/component/type'
import testData from '@Evolui/api/training/test/dataV3-barbara-treino-3.json'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { PlanData, Training } from '@Evolui/api/firestore/plans/type'
import { internalStyles } from '../../../components/CalendarItemList/styles'
import { useColorScheme } from '@Evolui/contexts'

interface DayPlanSheetProps {
  onSave: (selectedTime: string) => void
  bottomRef: React.RefObject<BottomSheetModalMethods>
  notificationAlert: string | null
  trainings: Training[]
  currentView: CurrenViewType
  setCurrentView: Dispatch<SetStateAction<CurrenViewType>>
  dayData: PlanData | undefined
}

export const DayPlanSheet: React.FC<DayPlanSheetProps> = ({
  onSave,
  bottomRef,
  notificationAlert,
  trainings,
  setCurrentView,
  dayData,
}) => {
  const { colorScheme } = useColorScheme()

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
  const [view, setView] = useState<CurrenViewType>('training-selection')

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

  function handleSave(): void {
    if (selectedTime) {
      onSave(selectedTime)
    }

    if (bottomRef.current) {
      bottomRef.current.snapToPosition(-1)
    }
  }

  function handleSaveNotification(): void {
    if (selectedTime) {
      onSave(selectedTime)
    }
    setView('training-selection')
    setCurrentView('training-selection')
  }

  const handleChangeView = (type: CurrenViewType) => {
    setView(type === 'training-selection' ? 'training-selection' : 'notification-scheduling')
    setCurrentView(type)
  }

  if (view === 'training-selection') {
    return (
      <Box>
        <Row alignItems="center" justifyContent="space-between" px={8} py={8} pt={12}>
          <Box>
            <Text.Body>Dia da semana</Text.Body>
          </Box>
          <Box>
            <ButtonAtom variant="icon" onPress={() => handleChangeView('notification-scheduling')}>
              <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
            </ButtonAtom>
          </Box>
        </Row>
        <Box flex={1} style={{ gap: 20 }}>
          {dayData &&
            dayData.trainings?.map((training, index) => (
              <Box key={index + 1} /* style={{ width: baseSize }} */>
                <Row
                  style={[
                    internalStyles(colorScheme).card,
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
              </Box>
            ))}
        </Box>
        <ButtonAtom onPress={handleSave}>Guardar</ButtonAtom>
      </Box>
    )
  }

  if (view === 'notification-scheduling') {
    return (
      <Box>
        <Text textAlign="center">data</Text>
        <SafeAreaView>
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            mode="time"
            is24Hour={true}
            onChange={onChange}
            display="spinner"
            textColor="#3C3C4399"
          />
        </SafeAreaView>
        <ButtonAtom onPress={handleSaveNotification}>Guardar</ButtonAtom>
      </Box>
    )
  }
}
