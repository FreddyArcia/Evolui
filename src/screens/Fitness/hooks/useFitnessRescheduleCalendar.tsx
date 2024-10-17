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
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { canceledProgram } from '@Evolui/store/fitness/canceledProgram'
import { handleActiveProgramStateUpdate } from '../libs/handleActiveProgramStateUpdate'
import { handleActiveProgramUpdate } from '../libs/handleActiveProgramUpdate'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'
import { currentActiveProgramAtom } from '@Evolui/store/fitness/currentActiveProgram'
import { getTrainingPattern } from '../libs/getTraininPattern'
import { delay } from 'lodash'
import { useRouter } from 'expo-router'
import { useGetActiveProgram } from '@Evolui/hooks/api/programs'

export const useFitnessRescheduleCalendar = (program_uuid: string) => {
  const [currentActiveProgram] = useAtom(currentActiveProgramAtom)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [cancelProgramAtom, setCancelProgramAtom] = useAtom(canceledProgram)
  const [changesSavedAtom, setChangeSavedAtom] = useAtom(changesSaved)

  const [calendarData, setCalendarData] = useState<WeekTrainingData[] | null>(null)

  const [isSaving, setIsSaving] = useState(false)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>({})
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)
  const [cancelProgramPopUp, setCancelProgramPopUp] = useState<boolean>(false)
  const [cancelNotificationPopUp, setCancelNotificationPopUp] = useState<boolean>(false)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined)
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined)

  const { goToFitnessViews } = useNavigateTo()

  const { push, canGoBack, back } = useRouter()
  const { handleForceJotaiData } = useGetActiveProgram()

  const getSubTitle = handleGetSubtitle

  const handleUpdateAction = async () => {
    setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true)
    await handleActiveProgramUpdate({
      calendarData,
      program_uuid,
      appStore,
    })
      .then(() => {
        setIsSaving(false)
        setChangeSavedAtom(true)
        goToFitnessViews({ subView: 'fitness' })
      })
      .catch((error) => {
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
        setIsSaving(false)
        setCancelProgramAtom(true)
        goToFitnessViews({ subView: 'fitness' })
      })
      .catch((error) => {
        console.error('Save failed:', error)
        setIsSaving(false)
        setAlertButtonDisabled(false)
        setScheduleButtonDisabled(false)
      })
  }

  const handleNotificationStorage = useCallback(
    (notification: string) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }

      calendarData.forEach((week) =>
        week.days.forEach((day) => {
          if (day.data) {
            day.data.notification = notification
          }
        })
      )
      setScheduleButtonDisabled(false)
    },
    [calendarData]
  )

  useEffect(() => {
    if (calendarData) {
      if (calendarData[0].days[0].data?.notification !== notificationAlert) {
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

  const handleDaysSelection = useCallback(
    (date: DateObject) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }

      const allDatesWithStatus = calendarData
        .flatMap((week) =>
          week.days
            .filter((day) => day.data && day.data.date)
            .map((day) => ({
              date: day.data!.date as string,
              is_done: day.data!.is_done || false,
            }))
        )
        .sort((a, b) => moment(a.date).diff(moment(b.date)))

      console.log('[All Dates with Status]', allDatesWithStatus)

      if (allDatesWithStatus.length === 0) {
        console.log('No existing dates found.')
        return
      }

      // 2. Find the index of the first date where is_done is false
      const firstNotDoneIndex = allDatesWithStatus.findIndex((d) => !d.is_done)
      if (firstNotDoneIndex === -1) {
        console.log('All dates are marked as done.')
        return
      }

      // 3. Extract the not-done dates starting from the first not-done date
      const notDoneDates = allDatesWithStatus.slice(firstNotDoneIndex)

      // 4. Calculate intervals (in days) between consecutive not-done dates
      const intervals: number[] = []
      for (let i = 1; i < notDoneDates.length; i++) {
        const current = moment(notDoneDates[i].date)
        const previous = moment(notDoneDates[i - 1].date)
        const gap = current.diff(previous, 'days')
        intervals.push(gap)
      }

      // 5. Define a default interval if there's only one not-done date
      const defaultInterval = 7 // You can adjust this default value as needed
      const trainingIntervals = intervals.length > 0 ? intervals : [defaultInterval]

      console.log('[Training Intervals]', trainingIntervals)

      // 6. Initialize currentDate based on the user's selected date
      let currentDate = moment(date.dateString)
      let intervalIndex = 0

      // 7. Clone calendarData to avoid mutating state directly
      const updatedCalendarData = calendarData.map((week) => ({
        ...week,
        days: week.days.map((day) => ({ ...day })),
      }))

      const trainingDates: MarkedDates = {}

      // 8. Iterate through the calendar and assign new training dates to not-done days
      updatedCalendarData.forEach((week) => {
        week.days.forEach((day) => {
          if (day.data) {
            if (day.data.is_done) {
              // Mark completed training days
              trainingDates[day.data.date!] = {
                selected: true,
                selected_color: '#67645E',
                is_done: true,
              }
            } else {
              // Assign new training date based on the currentDate
              day.data.date = currentDate.format('YYYY-MM-DD')
              trainingDates[day.data.date!] = {
                selected: true,
                selected_color: '#67645E',
              }

              // Update currentDate based on the next interval
              if (intervalIndex < trainingIntervals.length) {
                currentDate = currentDate.add(trainingIntervals[intervalIndex], 'days')
                intervalIndex++
              } else {
                // If all intervals are used, continue with the last interval or a default interval
                currentDate = currentDate.add(defaultInterval, 'days')
              }
            }
          }
        })
      })

      // 9. Update the calendarData state with the updated data
      setCalendarData(updatedCalendarData)
      console.log('[Training Dates]', trainingDates)
      return trainingDates
    },
    [calendarData, setCalendarData]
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
    if (calendarData) {
      const handledData = handleData(calendarData)

      if (handledData) {
        if (handledData.processedNotification) {
          setNotificationAlert(handledData.processedNotification)
        }
        if (handledData.dates) {
          setSelectedDates(handledData.dates)
        }
      }
    }
  }, [calendarData])

  useEffect(() => {
    setScheduleButtonDisabled(true)
    setAlertButtonDisabled(false)

    if (currentActiveProgram) {
      setSelectedDates({})
      setCalendarData(currentActiveProgram.history.weeks)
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

  const refreshJotai = async () => {
    setIsSaving(true)
    await handleForceJotaiData(program_uuid).then(() => {
      setCalendarData(null)
      setIsSaving(false)
      back() // Update operation successful
    })
  }

  return {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    handleCallBack,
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
    refreshJotai,
  }
}
