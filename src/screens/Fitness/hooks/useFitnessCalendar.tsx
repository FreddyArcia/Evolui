import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Row, useBottomSheet, Text } from '@Evolui/design-system'
import { useNavigation } from 'expo-router'
import { calendarFitnessDataAtom } from '@Evolui/store/fitness/calendar'
import moment from 'moment'
import { NotificationSheet } from '../components/programs/notificationSheet'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleGetSubtitle } from '../libs/handleGetSubtitle'
import { handleSave } from '../libs/handleSave'

export const useFitnessCalendar = (program_uuid: string) => {
  const [calendarData, setCalendarData] = useAtom(calendarFitnessDataAtom)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>({})
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined)
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined)
  const navigation = useNavigation()

  const getSubTitle = handleGetSubtitle

  const handleSaveAction = () => {
    handleSave({
      calendarData,
      program_uuid
    })
  }

  const handleDaysSelection = useCallback(
    (date: DateObject) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }

      const trainingDates: MarkedDates = {}
      const initialDate = date.dateString
      let currentDate = moment(initialDate)

      calendarData.forEach((week) => {
        week.trainingDays.forEach((day) => {
          if (day.data) {
            day.data.date = currentDate.format('YYYY-MM-DD')
            trainingDates[day.data.date] = {
              selected: true,
              selected_color: '#67645E',
            }
          }
          currentDate = currentDate.add(1, 'days')
        })
      })
      return trainingDates
    },
    [calendarData]
  )

  const handleNotificationStorage = useCallback(
    (notification: string) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }
      calendarData.forEach((week) => {
        week.trainingDays.forEach((day) => {
          if (day.data) {
            day.data.notification = notification
          }
        })
      })
    },
    [calendarData]
  )

  const handleCallBack = useCallback(
    (pressedDay: DateObject) => {
      if (pressedDay) {
        const trainingDates = handleDaysSelection(pressedDay)

        if (JSON.stringify(trainingDates) !== JSON.stringify(selectedDatesRef.current)) {
          setSelectedDates(trainingDates)
          trainingDatesRef.current = trainingDates

          setScheduleButtonDisabled(false)
          setAlertButtonDisabled(false)
        }
      }
    },
    [handleDaysSelection]
  )

  useEffect(() => {
    if (trainingDatesRef.current) {
      handleNotificationStorage(notificationAlert!)
    }
  }, [notificationAlert])

  useEffect(() => {
    setScheduleButtonDisabled(true)
    setAlertButtonDisabled(true)
  }, [])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } = useBottomSheet(
    {
      titleNode: (
        <Box>
          <Row alignItems="center" justifyContent="center" px={8} py={8} pt={12}>
            <Box flex={1} px={4} justifyContent="center" alignItems="center">
              <Text.H4Bold allowFontScaling={false}>Notificação de treinos</Text.H4Bold>
            </Box>
          </Row>
          <Row justifyContent="center" alignItems="center">
            <Box flex={1} px={4} justifyContent="center" alignItems="center">
              <Text>{getSubTitle(selectedDates)}</Text>
            </Box>
          </Row>
        </Box>
      ),
      openOnInit: false,
    }
  )

  const bottomSheet = bottomSheetComponentRenderFunction(
    <NotificationSheet
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationAlert)}
      bottomRef={bottomSheetRef}
      notificationAlert={notificationAlert}
    />
  )

  const handlePress = () => {
    presentBottomSheet()
  }

  return {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    handleCallBack,
    handlePress,
    bottomSheet,
    handleSaveAction,
  }
}
