import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { MutableRefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useBottomSheet, Text } from '@Evolui/design-system'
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
import { data } from '../../../../../../../api/firestore/plans/data/test-plans.json'
import { PlanData, Training } from '@Evolui/api/firestore/plans/type'
import { handleGetDayData } from '../libs/handleGetDayData'

export const useWeeklyPlanCalendar = () => {
  const [calendarData, setCalendarData] = useState(data)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | null>(null)
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const [trainings, setTrainings] = useState<Training[]>([])
  const previousSelectedDatesRef = useRef<MarkedDates | null>(null)
  const navigation = useNavigation()
  const [currentView, setCurrentView] = useState<CurrenViewType>('training-selection')
  const [selectedDayData, setSelectedDayData] = useState<PlanData | undefined>();

  const dateDataMap = useMemo(() => {
    const map: { [key: string]: any } = {};
    for (const item of calendarData) {
      // Ensure item.date matches day.dateString format ('YYYY-MM-DD')
      map[item.date] = item;
    }
    return map;
  }, [calendarData])
  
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

  /* const handleSaveAction = () => {
    handleSave({
      setCalendarData,
      setScheduleButtonDisabled,
      selectedDates,
      setSelectedDates,
      notificationAlert,
      previousSelectedDatesRef,
    })
    navigation.goBack()
  } */
  const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } = useBottomSheet(
    {
      titleNode:
        currentView === 'notification-scheduling' ? (
          <>
            <Text>Notificação de treino</Text>
          </>
        ) : (
          <Text></Text>
        ),
      openOnInit: false,
    }
  )

  /* const handleCallBack = useCallback(
    (markedDates: MarkedDates, selectedDaysArray: DateObject[]) => {},
    [selectedDates, presentBottomSheet]
  )
 */
  const handleDayPress = (day: DateObject) => {
    
    const isAlreadySelected = selectedDates && selectedDates[day.dateString];

    if (isAlreadySelected) {
      console.log(`${day.dateString} was already selected.`)
      const dayData = handleGetDayData(calendarData, day)
      setSelectedDayData(dayData);
      presentBottomSheet()
    } else {
      console.log(`${day.dateString} is was not selected.`)
    }
    
  }

  useEffect(() => {
    if (calendarData && calendarData.length > 0) {
      const handledData = handleDataToMarkedDate(calendarData)

      if (!areDatesEqual(handledData.dates, selectedDates)) {
        previousSelectedDatesRef.current = handledData.dates
        setNotificationAlert(handledData.notification)
        setSelectedDates(handledData.dates)
        setTrainings(handledData.trainings)
      }
    }
  }, [calendarData, selectedDates])

  const bottomSheet = bottomSheetComponentRenderFunction(
    <DayPlanSheet
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationAlert)}
      bottomRef={bottomSheetRef}
      notificationAlert={notificationAlert}
      trainings={trainings}
      currentView={currentView}
      setCurrentView={setCurrentView}
      dayData={selectedDayData}
    />
  )

  /* const handlePress = () => {
    presentBottomSheet()
  } */

  return {
    // handleSaveAction,
    // handleCallBack,
    handleDayPress,
    bottomSheet,
    alertButtonDisabled,
    scheduleButtonDisabled,
    selectedDates,
    calendarData,
    previousSelectedDatesRef,
  }
}
