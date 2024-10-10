import { ButtonAtom } from '@Evolui/components/atoms'
import { Box, Text } from '@Evolui/design-system'
import React, { useEffect, useState } from 'react'
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker'
import { Pressable, SafeAreaView } from 'react-native'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'

interface NotificationSheetProps {
  onSave: (selectedTime: string) => void
  bottomRef: React.RefObject<BottomSheetModalMethods>
  notificationAlert: string | null
}

export const NotificationSheet: React.FC<NotificationSheetProps> = ({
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
  const [selectedTime, setSelectedTime] = useState(() => {
    const dateObj = parseTime(notificationAlert)
    const hours = dateObj.getHours()
    const minutes = dateObj.getMinutes()
    return `${hours}:${minutes < 10 ? `0${minutes}` : minutes}`
  })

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

      const formattedTime = `${selectedHours}:${selectedMinutes < 10 ? `0${selectedMinutes}` : selectedMinutes}`
      setSelectedTime(formattedTime)
      setDate(selectedDate)
    }
  }

  function handleSave(): void {
    console.log(selectedTime)
    const timeToSave = selectedTime || `${date.getHours()}:${date.getMinutes()}`
    onSave(timeToSave)

    if (bottomRef.current) {
      bottomRef.current.snapToPosition(-1)
    }
  }

  function handleRemoval(): void {
    if (notificationAlert) {
      console.log('vou apagar')
      onSave('')
    }

    if (bottomRef.current) {
      bottomRef.current.snapToPosition(-1)
    }
  }

  return (
    <Box
      style={{
        paddingHorizontal: 16,
        paddingBottom: 48,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <SafeAreaView style={{ gap: 24 }}>
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode="time"
          is24Hour={true}
          onChange={onChange}
          display="spinner"
          textColor="#3C3C4399"
        />
        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ButtonAtom
            onPress={handleSave}
            style={{
              display: 'flex',
              alignSelf: 'stretch',
              paddingVertical: 8,
              paddingHorizontal: 32,
              gap: 10,
            }}
            styleText={{ fontSize: 18 }}
          >
            Guardar
          </ButtonAtom>
          <ButtonAtom
            disabled={!notificationAlert}
            variant="ghost"
            onPress={handleRemoval}
            style={{
              paddingHorizontal: 8,
              paddingVertical: 15,
              alignSelf: 'stretch',
              gap: 10,
            }}
          >
            Desativar notificações
          </ButtonAtom>
        </Box>
      </SafeAreaView>
    </Box>
  )
}
