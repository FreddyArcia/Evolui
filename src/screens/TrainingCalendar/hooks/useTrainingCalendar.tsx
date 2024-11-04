import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { calendarIsolatedTrainingDataAtom } from '@Evolui/store/training'
import { useAtom } from 'jotai'
import { MutableRefObject, useCallback, useEffect, useRef, useState } from 'react'
import { NotificationSheet } from '../component'
import { Box, Row, useBottomSheet, Text } from '@Evolui/design-system'
import { handleNotificationSave } from '../libs/handleNotificationSave'
import { handleSave } from '../libs/handleSave'
import { handleDataToMarkedDate } from '../libs/handleDataToMarkedDate'
import { useNavigation } from 'expo-router'
import { handleScheduleButton } from '../libs/handleScheduleButton'
import { handleAlertButton } from '../libs/handleAlertButton'
import { checkDates } from '../libs/checkDates'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { scheduleFitnessNotifications } from '@Evolui/lib/scheduleFitnessNotifications'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'
import { handleIsolatedTrainingsSchedule } from '../libs/handleIsolatedTrainingsSchedule'
import { TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { isolatedTrainingAtom } from '@Evolui/store/training/isolatedTrainingData'

export const useTrainingCalendar = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [isolatedTrainingScheduleData] = useAtom(calendarIsolatedTrainingDataAtom)
  const [isolatedTrainingDataAtom] = useAtom(isolatedTrainingAtom)
  const [, setChangeSavedAtom] = useAtom(changesSaved)

  const [calendarData, setCalendarData] = useState<TrainingDayData[] | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>(undefined)
  const [notificationHourAlert, setNotificationHourAlert] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<any[] | undefined>(undefined)
  const previousSelectedDatesRef = useRef<MarkedDates | undefined>(undefined)
  const originalDatesRef = useRef<MarkedDates | undefined>(undefined)

  const navigation = useNavigation()

  /* const areDatesEqual = (dates1: MarkedDates | undefined, dates2: MarkedDates | undefined) =>
    checkDates({ dates1, dates2 })

  const checkScheduleButtonStatus = (markedDates?: MarkedDates) =>
    handleScheduleButton({
      calendarData: calendarData,
      markedDates: markedDates,
      notificationHourAlert: notificationHourAlert,
    })

  const checkAlertButtonStatus = (
    previousSelectedDatesRef: MutableRefObject<MarkedDates | undefined>
  ) =>
    handleAlertButton({
      previousSelectedDatesRef: previousSelectedDatesRef,
    }) */

  const handleSaveAction = /* async */ () => {
    /* setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true) */
    /* await */ handleIsolatedTrainingsSchedule({
      calendarData,
      notifications,
      appStore,
    })
      /* .then(() => {
        scheduleFitnessNotifications(appStore?.user?.user_uuid!).then(() => {
          setIsSaving(false)
          setChangeSavedAtom(true)
          navigation.goBack()
        })
      })
      .catch((error) => {
        console.error('Update failed:', error)
        setIsSaving(false)
        setAlertButtonDisabled(false)
        setScheduleButtonDisabled(false)
      }) */
  }

  const handleDaySelection = (date: DateObject) => {
    if (!isolatedTrainingDataAtom) {
      console.log('no isolated training data')
      return
    }

    // Ensure previousSelectedDatesRef.current is initialized
    if (!previousSelectedDatesRef.current) {
      previousSelectedDatesRef.current = {}
    }

    // Copy the current selected dates
    let trainingDates = { ...previousSelectedDatesRef.current }

    const isDateSelected = !!trainingDates[date.dateString]

    if (isDateSelected) {
      // Deselect the date
      delete trainingDates[date.dateString]

      // Remove the corresponding TrainingDayData from calendarData
      setCalendarData((prevCalendarData) =>
        (prevCalendarData || []).filter((item) => item.data?.date !== date.dateString)
      )
    } else {
      // Select the date
      trainingDates[date.dateString] = {
        selected: true,
        selected_color: '#67645E',
      }

      // Create a new TrainingDayData object using the data from isolatedTrainingDataAtom and the selected date
      const newTrainingDayData: TrainingDayData = {
        data: {
          ...isolatedTrainingDataAtom.data!,
          date: date.dateString,
        },
      }

      // Add the new TrainingDayData to calendarData
      setCalendarData((prevCalendarData) => [...(prevCalendarData || []), newTrainingDayData])
    }

    // Update the selected dates
    setSelectedDates(trainingDates)
    return trainingDates
  }

  const handleCallBack = useCallback(
    (pressedDay: DateObject) => {
      if (pressedDay) {
        const trainingDates = handleDaySelection(pressedDay)

        const equalToOriginal =
          Object.keys(trainingDates!).length === Object.keys(originalDatesRef.current!).length &&
          Object.keys(trainingDates!)
            .sort()
            .every((key, index) => key === Object.keys(originalDatesRef.current!).sort()[index])

        if (equalToOriginal) {
          setSelectedDates(trainingDates)
          previousSelectedDatesRef.current = trainingDates
          setScheduleButtonDisabled(true)
          setAlertButtonDisabled(true)
          return
        }

        if (JSON.stringify(trainingDates) !== JSON.stringify(previousSelectedDatesRef.current)) {
          setSelectedDates(trainingDates)
          previousSelectedDatesRef.current = trainingDates

          setScheduleButtonDisabled(false)
          setAlertButtonDisabled(false)
        }
      }
    },
    [handleDaySelection]
  )

  useEffect(() => {
    if (calendarData) {
      const handledData = handleDataToMarkedDate(calendarData)

      if (handledData) {
        if (handledData.processedNotification) {
          setNotificationHourAlert(handledData.processedNotification)
        }
        if (handledData.dates) {
          originalDatesRef.current = handledData.dates || {}
          previousSelectedDatesRef.current = handledData.dates || {}
          setSelectedDates(handledData.dates)
        }
      }
    } else {
      originalDatesRef.current = {}
      previousSelectedDatesRef.current = {}
    }
  }, [calendarData])

  useEffect(() => {
    setScheduleButtonDisabled(true)
    setAlertButtonDisabled(true)
    if (isolatedTrainingScheduleData) {
      setSelectedDates({})
      const newReference = JSON.parse(JSON.stringify(isolatedTrainingScheduleData))
      setCalendarData(newReference)
    }
    setSelectedDates({})
    setCalendarData(null)
  }, [])

  const { bottomSheetComponentRenderFunction, presentBottomSheet, bottomSheetRef } = useBottomSheet(
    {
      titleNode: (
        <Box>
          <Row alignItems="center" justifyContent="center" px={8} py={8} pt={12}>
            <Box flex={1} px={4} justifyContent="center" alignItems="center">
              <Text.H4Bold allowFontScaling={false}>Notificação de treino</Text.H4Bold>
            </Box>
          </Row>
          <Row justifyContent="center" alignItems="center"></Row>
        </Box>
      ),
      openOnInit: false,
    }
  )

  const bottomSheet = bottomSheetComponentRenderFunction(
    <NotificationSheet
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationHourAlert)}
      bottomRef={bottomSheetRef}
      notificationHourAlert={notificationHourAlert}
    />
  )

  /* useEffect(() => {
    if (calendarData) {
      if (calendarData[0].data.training.data?.notification !== notificationHourAlert) {
        const scheduledNotifications = handleNotificationStorage(notificationHourAlert!)

        setNotifications(scheduledNotifications)
        setScheduleButtonDisabled(false)
      }
    }
  }, [notificationHourAlert, calendarData]) */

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
    isSaving,
  }
}
