import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Row, useBottomSheet, Text, Center, Loader } from '@Evolui/design-system'
import { calendarFitnessDataAtom } from '@Evolui/store/fitness/calendar'
import moment from 'moment'
import { NotificationSheet } from '../components/programs/notificationSheet'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleGetSubtitle } from '../libs/handleGetSubtitle'
import { handleSave } from '../libs/handleSave'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { hasActiveProgram } from '@Evolui/store/fitness/hasActiveProgram'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { rescheduleActiveProgram } from '@Evolui/store/fitness/rescheduleActiveProgram'
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'

type TrainingStatus = { [key: string]: boolean }

export const useFitnessRescheduleCalendar = () => {
  const [calendarData, setCalendarData] = useAtom(rescheduleActiveProgram)

  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [activeProgram, setActiveProgram] = useAtom(hasActiveProgram)

  const [isSaving, setIsSaving] = useState(false)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>({})
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const [trainingIsDone, setTrainingIsDone] = useState<TrainingStatus | null>(null)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined)
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined)
  const { goToFitnessViews } = useNavigateTo()

  const getSubTitle = handleGetSubtitle

  /* const handleSaveAction = async () => {
    setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true)
    await handleSave({
      calendarData,
      program_uuid,
      appStore,
    })
      .then(() => {
        // Save operation successful
        setIsSaving(false)
        setActiveProgram(true)
        // NAVIGATION
        goToFitnessViews({ subView: 'fitness' })
      })
      .catch((error) => {
        // Handle errors here
        console.error('Save failed:', error)
        setIsSaving(false)
        setAlertButtonDisabled(false)
        setScheduleButtonDisabled(false)
      })
  } */

  /* const handleDaysSelection = useCallback(
    (date: DateObject) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }

      const trainingDates: MarkedDates = {}
      const initialDate = date.dateString
      let currentDate = moment(initialDate)

      calendarData.data.forEach((week) => {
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
  ) */

  /* const handleNotificationStorage = useCallback(
    (notification: string) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }
      calendarData.data.forEach((week) => {
        week.trainingDays.forEach((day) => {
          if (day.data) {
            day.data.notification = notification
          }
        })
      })
    },
    [calendarData]
  ) */

  /* const handleCallBack = useCallback(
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
  ) */

  /* useEffect(() => {
    if (trainingDatesRef.current) {
      handleNotificationStorage(notificationAlert!)
    }
  }, [notificationAlert]) */

  const handleData = (data: WeekTrainingData[]) => {
    const dates = {} as MarkedDates
    const completedTrainings: { [key: string]: boolean } = {}

    data.forEach((week) =>
      week.days.forEach((day) => {
        if (day.data?.date) {
          const newKey: string | undefined = day.data.date
          dates[newKey] = {
            selected: true,
            selected_color: '#AFABA4',
          }
        }
      })
    )

    const processedNotification = data.map((week) =>
      week.days.find((day) => day.data?.notification)
    )

    data.map((week) =>
      week.days.map((day) => {
        if (day.data?.date) {
          const newKey: string = day.data.date
          completedTrainings[newKey] = day.data.is_done ?? false
        }
      })
    )

    return { dates, completedTrainings, notificationAlert }
  }

  useEffect(() => {
    setScheduleButtonDisabled(true)
    setAlertButtonDisabled(true)

    if (calendarData && calendarData.length > 0) {
      const handledData = handleData(calendarData)

      if (handledData) {
        if (handledData.dates) {
          setSelectedDates(handledData.dates)
        }
        if (handledData.notificationAlert) {
          setNotificationAlert(notificationAlert)
        }
        if (handledData.completedTrainings) {
          setTrainingIsDone(handledData.completedTrainings)
        }
      }
    }
  }, [])

  /* const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } = useBottomSheet(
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
  ) */

  /* const bottomSheet = bottomSheetComponentRenderFunction(
    <NotificationSheet
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationAlert)}
      bottomRef={bottomSheetRef}
      notificationAlert={notificationAlert}
    />
  ) */

  /* const handlePress = () => {
    presentBottomSheet()
  } */

  return {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    /* handleCallBack,
    handlePress,
    bottomSheet,
    handleSaveAction, */
    isSaving,
  }
}
