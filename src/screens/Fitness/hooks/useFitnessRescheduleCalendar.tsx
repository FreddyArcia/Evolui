import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Row, useBottomSheet, Text } from '@Evolui/design-system'
import moment from 'moment'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleGetSubtitle } from '../libs/handleGetSubtitle'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { ProgramTrainingData, WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { canceledProgram } from '@Evolui/store/fitness/canceledProgram'
import { handleActiveProgramStateUpdate } from '../libs/handleActiveProgramStateUpdate'
import { handleActiveProgramUpdate } from '../libs/handleActiveProgramUpdate'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'
import { currentActiveProgramAtom } from '@Evolui/store/fitness/currentActiveProgram'
import { handleData } from '../libs/handleData'
import { TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { RescheduleNotificationSheet } from '../components/programs/rescheduleNotificationSheet'
import { NotificationDataUpdate } from '../type'
import { scheduleFitnessNotifications } from '@Evolui/lib/scheduleFitnessNotifications'

export const useFitnessRescheduleCalendar = (program_uuid: string) => {
  const [currentActiveProgram] = useAtom(currentActiveProgramAtom)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [, setCancelProgramAtom] = useAtom(canceledProgram)
  const [, setChangeSavedAtom] = useAtom(changesSaved)

  const [calendarData, setCalendarData] = useState<ProgramTrainingData[] | null>(null)

  const [isSaving, setIsSaving] = useState(false)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>({})
  const [notificationHourAlert, setNotificationHourAlert] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<NotificationDataUpdate[] | undefined>(
    undefined
  )
  const [cancelProgramPopUp, setCancelProgramPopUp] = useState<boolean>(false)
  const [cancelNotificationPopUp, setCancelNotificationPopUp] = useState<boolean>(false)
  const [firstTime, setFirstTime] = useState<boolean>(true)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined)
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined)
  const originalDatesRef = useRef<MarkedDates | undefined>(undefined)

  const { goToFitnessViews } = useNavigateTo()

  const getSubTitle = handleGetSubtitle

  const handleUpdateAction = async () => {
    setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true)
    await handleActiveProgramUpdate({
      calendarData,
      notifications,
      program_uuid,
      appStore,
    })
      .then(() => {
        scheduleFitnessNotifications(appStore?.user?.user_uuid!).then(() => {
          setIsSaving(false)
          setChangeSavedAtom(true)
          goToFitnessViews({ subView: 'fitness' })
        })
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
      notifications,
      appStore,
    })
      .then(() => {
        scheduleFitnessNotifications(appStore?.user?.user_uuid!).then(() => () => {
          setIsSaving(false)
          setCancelProgramAtom(true)
          goToFitnessViews({ subView: 'fitness' })
        })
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

      const programNotifications: NotificationDataUpdate[] = []
      if (notification) {
        calendarData.forEach((day) => {
          programNotifications.push({
            notification_uuid: day.notification_uuid!,
            data: {
              user_uuid: appStore?.user?.user_uuid!,
              title: 'Hoje é dia de treino',
              body: `Preparada para te desafiares?`,
              date: day.data.training.data?.date!,
              hour: notification,
              isRecurring: false,
              training_uuid: day.data.training.data?.training_uuid,
              uuid: day.data.training.data?.uuid!
            },
          })
        })
      } else {
        calendarData.forEach((day) => {
          if (day.notificationData) {
            programNotifications.push({
              notification_uuid: day.notification_uuid!,
            })
          }
        })
      }

      return programNotifications
    },
    [calendarData]
  )

  useEffect(() => {
    if (calendarData) {
      if (calendarData[0].data.training.data?.notification !== notificationHourAlert) {
        const scheduledNotifications = handleNotificationStorage(notificationHourAlert!)

        setNotifications(scheduledNotifications)
        setScheduleButtonDisabled(false)
      }
    }
  }, [notificationHourAlert, calendarData])

  const handleDaysSelection = (date: DateObject) => {
    if (!calendarData) {
      console.log('no calendar data')
      return
    }

    // 1. Extract all dates with status
    const allDatesWithStatus = calendarData
      .filter((day) => day.data.training.data && day.data.training.data.date)
      .map((day) => ({
        date: day.data.training.data!.date as string,
        is_done: day.data.training.data!.is_done || false,
      }))
      .sort((a, b) => moment(a.date).diff(moment(b.date)))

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
    const defaultInterval = 7
    const trainingIntervals = intervals.length > 0 ? intervals : [defaultInterval]

    // 6. Initialize currentDate based on the user's selected date
    let currentDate = moment(date.dateString)
    let intervalIndex = 0

    // 7. Clone calendarData to avoid mutating state directly
    const updatedCalendarData: ProgramTrainingData[] = calendarData.map((programTraining) => ({
      ...programTraining,
      data: {
        ...programTraining.data,
        training: {
          ...programTraining.data.training,
        },
      },
    }))

    const trainingDates: MarkedDates = {}

    // 8. Iterate through the calendar and assign new training dates to not-done days
    updatedCalendarData.forEach((programTraining) => {
      const trainingDay: TrainingDayData | null = programTraining.data.training

      if (trainingDay && trainingDay.data) {
        const trainingDate = trainingDay.data.date
        const isDone = trainingDay.data.is_done || false

        if (isDone) {
          // Mark completed training days
          if (trainingDate) {
            // Ensure trainingDate is not undefined
            trainingDates[trainingDate] = {
              selected: true,
              selected_color: '#67645E',
              is_done: true,
            }
          }
        } else {
          // Assign new training date based on the currentDate
          trainingDay.data.date = currentDate.format('YYYY-MM-DD') // Direct assignment without optional chaining

          if (trainingDay.data.date) {
            // Ensure the new date is defined
            trainingDates[trainingDay.data.date] = {
              selected: true,
              selected_color: '#67645E',
            }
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

    // 9. Update the calendarData state with the updated data
    setCalendarData(updatedCalendarData)
    return trainingDates
  }

  const handleCallBack = useCallback(
    (pressedDay: DateObject) => {
      if (pressedDay) {
        const trainingDates = handleDaysSelection(pressedDay)
        trainingDatesRef.current = trainingDates
        selectedDatesRef.current = selectedDates

        if (firstTime) {
          originalDatesRef.current = selectedDates
          setFirstTime(false)
        }

        const equalToOriginal =
          Object.keys(trainingDates!).length === Object.keys(originalDatesRef.current!).length &&
          Object.keys(trainingDates!)
            .sort()
            .every((key, index) => key === Object.keys(originalDatesRef.current!).sort()[index])

        if (equalToOriginal) {
          setScheduleButtonDisabled(true)
          return
        }

        if (JSON.stringify(trainingDates) !== JSON.stringify(selectedDatesRef.current)) {
          setSelectedDates(trainingDates)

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
          setNotificationHourAlert(handledData.processedNotification)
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
      const newHistoryWeeksReference = JSON.parse(
        JSON.stringify(currentActiveProgram.activeTraining)
      )
      setCalendarData(newHistoryWeeksReference)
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
    <RescheduleNotificationSheet
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationHourAlert)}
      bottomRef={bottomSheetRef}
      notificationHourAlert={notificationHourAlert}
      handleCancelSchedulePopUp={handleCancelSchedulePopUp}
    />
  )

  const handlePress = () => {
    presentBottomSheet()
  }

  const handleScheduleCancel = () => {
    setNotificationHourAlert('')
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
  }
}
