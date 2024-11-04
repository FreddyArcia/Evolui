import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { MutableRefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useBottomSheet, Text, Row, Box } from '@Evolui/design-system'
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
import { DayData, PlanData, Training } from '@Evolui/api/firestore/plans/type'
import { handleGetDayData } from '../libs/handleGetDayData'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'

export const useWeeklyPlanCalendar = () => {
  const [calendarData, setCalendarData] = useState(data)
  /* const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true) */
  const [selectedDates, setSelectedDates] = useState<MarkedDates | null>(null)
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const [trainings, setTrainings] = useState<Training[]>([])
  const previousSelectedDatesRef = useRef<MarkedDates | null>(null)
  const navigation = useNavigation()
  const [currentView, setCurrentView] = useState<CurrenViewType>('training-selection')
  const [selectedDayData, setSelectedDayData] = useState<DayData | undefined>()

  const areDatesEqual = (dates1: MarkedDates | null, dates2: MarkedDates | null) =>
    checkDates({ dates1, dates2 })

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

  const handleChangeView = useCallback(
    (type: CurrenViewType) => {
      setCurrentView(type)
    },
    [setCurrentView]
  )

  const titleOptions = useMemo(
    () => ({
      ...(currentView === 'notification-scheduling'
        ? { titleNode:<Text.H4Bold style={{textAlign: 'center', paddingVertical: 8}}>Notificação de treino</Text.H4Bold>  }
        : {
            titleNode: (
              <Row
                alignItems="center"
                justifyContent="space-between"
                pt={12}
                style={{ alignSelf: 'stretch', paddingVertical: 4, paddingHorizontal: 16 }}
              >
                <Box>
                  <Text.H4Bold>
                    {selectedDayData?.weekDay}, {selectedDayData?.dateInfo.day}/
                    {selectedDayData?.dateInfo.month}{' '}
                  </Text.H4Bold>
                </Box>
                <Box>
                  <ButtonAtom
                    variant="icon"
                    onPress={() => handleChangeView('notification-scheduling')}
                  >
                    <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
                  </ButtonAtom>
                </Box>
              </Row>
            ),
          }),
      openOnInit: false,
    }),
    [currentView, selectedDayData]
  )

  const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } =
    useBottomSheet(titleOptions)

  const handleDayPress = (day: DateObject) => {
    const isAlreadySelected = selectedDates && selectedDates[day.dateString]

    if (isAlreadySelected) {
      const dayData = handleGetDayData(calendarData, day)
      setSelectedDayData(dayData)
      setCurrentView('training-selection')
      presentBottomSheet()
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

  return {
    handleDayPress,
    bottomSheet,
    selectedDates,
  }
}