import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Row, useBottomSheet, Text, Center, Loader } from '@Evolui/design-system'
import { calendarFitnessDataAtom } from '@Evolui/store/fitness/calendar'
import moment from 'moment'
import { NotificationSheet } from '../components/programs/notificationSheet'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleGetSubtitle } from '../libs/handleGetSubtitle'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { hasActiveProgram } from '@Evolui/store/fitness/hasActiveProgram'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { rescheduleActiveProgram } from '@Evolui/store/fitness/rescheduleActiveProgram'
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { canceledProgram } from '@Evolui/store/fitness/canceledProgram'
import { handleActiveProgramStateUpdate } from '../libs/handleActiveProgramStateUpdate'
import { handleActiveProgramUpdate } from '../libs/handleActiveProgramUpdate'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'

type TrainingStatus = { [key: string]: boolean }

export const useFitnessRescheduleCalendar = (program_uuid: string) => {
  const [calendarData, setCalendarData] = useAtom(rescheduleActiveProgram)

  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [activeProgram, setActiveProgram] = useAtom(hasActiveProgram)
  const [cancelProgramAtom, setCancelProgramAtom] = useAtom(canceledProgram)
  const [changesSavedAtom, setChangeSavedAtom] = useAtom(changesSaved)

  const [isSaving, setIsSaving] = useState(false)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>({})
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const [cancelProgramPopUp, setCancelProgramPopUp] = useState<boolean>(false)
  const [cancelNotificationPopUp, setCancelNotificationPopUp] = useState<boolean>(false)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined)
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined)
  const calendarDataRef = useRef<WeekTrainingData[] | null>(null)

  const { goToFitnessViews } = useNavigateTo()

  const getSubTitle = handleGetSubtitle

  const handleUpdateAction = async () => {
    setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true)
    await handleActiveProgramUpdate({
      calendarData: calendarDataRef,
      program_uuid,
      appStore,
    })
      .then(() => {
        // Update operation successful
        setIsSaving(false)
        setChangeSavedAtom(true)
        // NAVIGATION
        goToFitnessViews({ subView: 'fitness' })
      })
      .catch((error) => {
        // Handle errors here
        console.error('Update failed:', error)
        setIsSaving(false)
        setAlertButtonDisabled(false)
        setScheduleButtonDisabled(false)
      })
  }

  const handleCancelation = async () => {
    setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true)

    await handleActiveProgramStateUpdate({
      program_uuid,
      appStore,
    })
      .then(() => {
        // Save operation successful
        setIsSaving(false)
        setCancelProgramAtom(true)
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
  }

  const handleNotificationStorage = useCallback(
    (notification: string) => {
      console.log('entrei aqui!', notification)
      if (!calendarDataRef.current) {
        console.log('no calendar data')
        return
      }
      console.log('antes', calendarDataRef.current[0].days[0].data?.notification)

      calendarDataRef.current.forEach((week) =>
        week.days.forEach((day) => {
          if (day.data) {
            day.data.notification = notification
          }
        })
      )
      console.log('depois', calendarDataRef.current[0].days[0].data?.notification)
      setScheduleButtonDisabled(false)
    },
    [calendarDataRef.current]
  )

  useEffect(() => {
    if (calendarDataRef.current) {
      if (calendarDataRef.current[0].days[0].data?.notification !== notificationAlert) {
        console.log('notification', notificationAlert)
        handleNotificationStorage(notificationAlert!)
      }
    }
  }, [notificationAlert])

  const handleData = (data: WeekTrainingData[]) => {
    const dates = {} as MarkedDates

    data.forEach((week) =>
      week.days.forEach((day) => {
        if (day.data?.date) {
          const newKey: string = day.data.date

          dates[newKey] = {
            selected: true,
            selected_color: '#AFABA4',
            custom_color: '#CBC6BE',
            is_done: day.data.is_done ?? false,
          }
        }
      })
    )

    const processedNotification: string =
      data
        .map((week) => week.days.find((day) => day.data?.notification))
        .find((entry) => entry != null)?.data?.notification || ''

    return { dates, processedNotification }
  }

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

  useEffect(() => {
    setScheduleButtonDisabled(true)
    setAlertButtonDisabled(false)

    if (calendarData && calendarData.length > 0) {
      const handledData = handleData(calendarData)

      console.log('dates', handledData.dates)
      console.log('notification', handledData.processedNotification)

      if (handledData) {
        if (handledData.processedNotification) {
          setNotificationAlert(handledData.processedNotification)
        }
        if (handledData.dates) {
          setSelectedDates(handledData.dates)
        }
      }
      calendarDataRef.current = calendarData
    }
  }, [])

  const handleCancelProgramPopUp = (action: boolean) => {
    setCancelProgramPopUp(action)
  }

  const handleCancelSchedulePopUp = (action: boolean) => {
    setCancelNotificationPopUp(action)
  }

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
      handleCancelSchedulePopUp={handleCancelSchedulePopUp}
    />
  )

  const handlePress = () => {
    presentBottomSheet()
  }

  const handleScheduleCancel = () => {
    setNotificationAlert('')
  }

  return {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    /* handleCallBack,*/
    handlePress,
    bottomSheet,
    handleUpdateAction,
    isSaving,
    cancelProgramPopUp,
    handleCancelProgramPopUp,
    handleCancelSchedulePopUp,
    handleCancelation,
    handleScheduleCancel,
    cancelNotificationPopUp,
  }
}
