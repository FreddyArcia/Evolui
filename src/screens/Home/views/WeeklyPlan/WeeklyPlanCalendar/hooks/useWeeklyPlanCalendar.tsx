import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { MutableRefObject, useCallback, useEffect, useRef, useState } from 'react'
import { useBottomSheet,Text } from '@Evolui/design-system'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleSave } from '../libs/handleSave'
import { handleDataToMarkedDate } from '../libs/handleDataToMarkedDate'
import { useNavigation } from 'expo-router'
import { handleScheduleButton } from '../libs/handleScheduleButton'
import { handleAlertButton } from '../libs/handleAlertButton'
import { checkDates } from '../libs/checkDates'
import { DayPlanSheet } from '../components'
import { CurrenViewType } from '@Evolui/screens/TrainingCalendar/component/type'
import { calendarWeeklyDataAtom } from '@Evolui/store/weeklyplan/calendar'

export const useWeeklyPlanCalendar = () => {
  const [calendarData, setCalendarData] = useAtom(calendarWeeklyDataAtom)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | null>(null)
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const previousSelectedDatesRef = useRef<MarkedDates | null>(null)
  const navigation = useNavigation()
  const [currentView, setCurrentView] = useState<CurrenViewType>(
    'training-selection'
  )

  const areDatesEqual = (dates1:MarkedDates | null, dates2:MarkedDates | null) => checkDates({dates1, dates2})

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

      if (
        markedDates &&
        markedDatesKeys.length === 0 &&
        previousSelectedDatesRef.current &&
        JSON.stringify(previousSelectedDatesRef.current).length > 0
      ) {
        console.log('Selected Days Array:', selectedDaysArray.length)
        setScheduleButtonDisabled(checkScheduleButtonStatus())
        previousSelectedDatesRef.current = null

        setAlertButtonDisabled(checkAlertButtonStatus(previousSelectedDatesRef))

        return
      }

      if (
        markedDates &&
        markedDatesKeys.length > 0 &&
        !areDatesEqual(markedDates, previousSelectedDatesRef.current)
      ) {
        const newButtonState = checkScheduleButtonStatus(markedDates)

        if (scheduleButtonDisabled !== newButtonState) {
          setScheduleButtonDisabled(newButtonState)
        }

        console.log('Selected Days Array:', selectedDaysArray.length)
        previousSelectedDatesRef.current = { ...markedDates }

        setAlertButtonDisabled(checkAlertButtonStatus(previousSelectedDatesRef))
        setSelectedDates(markedDates)
        return
      }
    },
    [scheduleButtonDisabled, previousSelectedDatesRef.current, selectedDates]
  )

  useEffect(() => {
    if (calendarData && calendarData.length > 0) {
      const handledData = handleDataToMarkedDate(calendarData)
      console.log('Handled data: ', handledData.dates, handledData.notification)
      if (!areDatesEqual(handledData.dates, selectedDates)) {
        
        previousSelectedDatesRef.current = handledData.dates
        setNotificationAlert(handledData.notification)
        setSelectedDates(handledData.dates)
      }
    }

    setAlertButtonDisabled(checkAlertButtonStatus(previousSelectedDatesRef))
    setScheduleButtonDisabled(checkScheduleButtonStatus())
  }, [calendarData, notificationAlert])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } = useBottomSheet(
    {
      titleNode: currentView === "notification-scheduling" ? <><Text>Notificação de treino</Text></> : <Text></Text>,
      openOnInit: false,
    }
  )

  const bottomSheet = bottomSheetComponentRenderFunction(
    <DayPlanSheet
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationAlert)}
      bottomRef={bottomSheetRef}
      notificationAlert={notificationAlert}
      currentView={currentView}
      setCurrentView={setCurrentView}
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
