import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { Box, Row } from '@Evolui/design-system'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { SafeAreaView } from 'react-native'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { Text } from '@Evolui/design-system'
import { CurrenViewType } from '@Evolui/screens/TrainingCalendar/component/type'
import testData from '@Evolui/api/training/test/dataV3-barbara-treino-3.json'
import { ItemList } from '@Evolui/components/atoms/ItemList'

interface DayPlanSheetProps {
  onSave: (selectedTime: string) => void
  bottomRef: React.RefObject<BottomSheetModalMethods>
  notificationAlert: string | null
  currentView: CurrenViewType
  setCurrentView: Dispatch<SetStateAction<CurrenViewType>>
}

export const DayPlanSheet: React.FC<DayPlanSheetProps> = ({
  onSave,
  bottomRef,
  notificationAlert,
  setCurrentView,
}) => {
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
          {
            /* AQUI VAI SER TREINOS */
          }
        </Box>
        <ButtonAtom onPress={handleSave}>Guardar</ButtonAtom>
      </Box>
    )
  }

  if (view === 'notification-scheduling') {
    return (
      <Box>
        <Text textAlign='center'>data</Text>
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
