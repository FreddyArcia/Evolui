import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { calendarDataAtom } from '@Evolui/store/training'
import { useAtom } from 'jotai'
import { MutableRefObject, useCallback, useEffect, useRef, useState } from 'react'
import { NotificationSheet } from '../component'
import { useBottomSheet } from '@Evolui/design-system'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleSave } from '../libs/handleSave'
import { handleDataToMarkedDate } from '../libs/handleDataToMarkedDate'
import { useNavigation } from 'expo-router'
import { handleScheduleButton } from '../libs/handleScheduleButton'
import { handleAlertButton } from '../libs/handleAlertButton'
import { checkDates } from '../libs/checkDates'

export const useTrainingCalendar = () => {
  const [calendarData, setCalendarData] = useAtom(calendarDataAtom)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | null>(null)
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const previousSelectedDatesRef = useRef<MarkedDates | null>(null)
  const navigation = useNavigation()

  const areDatesEqual = (dates1: MarkedDates | null, dates2: MarkedDates | null) =>
    checkDates({ dates1, dates2 })

  const checkScheduleButtonStatus = (markedDates?: MarkedDates) =>
    handleScheduleButton({
      calendarData: calendarData,
      markedDates: markedDates,
      notificationAlert: notificationAlert,
    })

  const checkAlertButtonStatus = (previousSelectedDatesRef: MutableRefObject<MarkedDates | null>) =>
    handleAlertButton({
      previousSelectedDatesRef: previousSelectedDatesRef,
    })

  const handleSaveAction = () => {
    handleSave({
      setCalendarData,
      setScheduleButtonDisabled,
      selectedDates,
      setSelectedDates,
      notificationAlert,
      previousSelectedDatesRef,
    })
    navigation.goBack()
  }

  const handleCallBack = useCallback(
    (markedDates: MarkedDates, selectedDaysArray: DateObject[]) => {
      const markedDatesKeys = Object.keys(markedDates)
      console.log("i'm in callback")
      if (
        markedDates &&
        markedDatesKeys.length === 0 &&
        previousSelectedDatesRef.current &&
        JSON.stringify(previousSelectedDatesRef.current).length > 0
      ) {
        console.log('i entered here')
        console.log('Selected Days Array:', selectedDaysArray.length)
/*         if (selectedDaysArray.length === 0) {
          console.log('No selected days, resetting previousSelectedDatesRef')
          previousSelectedDatesRef.current = null // Only reset if there are no selected days
        } */
        setScheduleButtonDisabled(checkScheduleButtonStatus())
        setAlertButtonDisabled(checkAlertButtonStatus(previousSelectedDatesRef))

        return
      }

      if (
        markedDates &&
        markedDatesKeys.length > 0 &&
        !areDatesEqual(markedDates, previousSelectedDatesRef.current)
      ) {
        const newButtonState = checkScheduleButtonStatus(markedDates)
        console.log('here')
        if (scheduleButtonDisabled !== newButtonState) {
          setScheduleButtonDisabled(newButtonState)
          console.log('also here')
        }
        console.log('even here')
        console.log('Selected Days Array:', selectedDaysArray.length)
        previousSelectedDatesRef.current = { ...markedDates }

        setAlertButtonDisabled(checkAlertButtonStatus(previousSelectedDatesRef))
        setSelectedDates(markedDates)
        return
      }
    },
    [scheduleButtonDisabled, previousSelectedDatesRef.current]
  )

  useEffect(() => {
    console.log(calendarData)

    if (calendarData && calendarData.length > 0) {
      const handledData = handleDataToMarkedDate(calendarData)
      console.log('Handled data: ', handledData.dates, handledData.notification)

      if (!areDatesEqual(handledData.dates, previousSelectedDatesRef.current)) {
        previousSelectedDatesRef.current = handledData.dates
        setSelectedDates(handledData.dates)
      }

      if (handledData.notification !== notificationAlert) {
        setNotificationAlert(handledData.notification)
      }
    }

    console.log('back here')

    setAlertButtonDisabled(checkAlertButtonStatus(previousSelectedDatesRef))
    setScheduleButtonDisabled(checkScheduleButtonStatus())
  }, [calendarData])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } = useBottomSheet(
    {
      title: 'Notificação de treino',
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
    handleSaveAction,
    handleCallBack,
    handlePress,
    bottomSheet,
    alertButtonDisabled,
    scheduleButtonDisabled,
    selectedDates,
    calendarData,
    previousSelectedDatesRef,
  }
}
