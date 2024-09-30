import { ButtonAtom } from '@Evolui/components/atoms'
import { Box } from '@Evolui/design-system'
import React, { useEffect, useState } from 'react'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { SafeAreaView } from 'react-native'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'

interface DayPlanSheetProps {
  onSave: (selectedTime: string) => void
  bottomRef: React.RefObject<BottomSheetModalMethods>
  notificationAlert: string | null
}

export const DayPlanSheet: React.FC<DayPlanSheetProps> = ({
  onSave,
  bottomRef,
  notificationAlert,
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
  const [view, setView] = useState<'training-selection' | 'notification-scheduling'>('training-selection')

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

  const handleChangeView = (type: String) => {
    if (type === 'training-selection') {
      setView('training-selection')
    } else {
      setView('notification-scheduling')
    }
  }

  return (
    <Box>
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
      <ButtonAtom onPress={handleSave}>Guardar</ButtonAtom>
    </Box>
  )
}
