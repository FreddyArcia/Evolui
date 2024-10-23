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
import { NotificationData, NotificationFitness } from '../type'
import { scheduleFitnessNotifications } from '@Evolui/lib/scheduleFitnessNotifications'

export const useFitnessCalendar = (program_uuid: string) => {
  const [calendarData, setCalendarData] = useAtom(calendarFitnessDataAtom)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [activeProgram, setActiveProgram] = useAtom(hasActiveProgram)

  const [isSaving, setIsSaving] = useState(false)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>({})
  const [notificationHourAlert, setNotificationHourAlert] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<NotificationData[] | undefined>(undefined)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined)
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined)
  const { goToFitnessViews } = useNavigateTo()

  const getSubTitle = handleGetSubtitle

  const handleSaveAction = async () => {
    setIsSaving(true)
    setAlertButtonDisabled(true)
    setScheduleButtonDisabled(true)
    await handleSave({
      calendarData,
      notifications,
      program_uuid,
      appStore,
    })
      .then(() => {
        scheduleFitnessNotifications(appStore?.user?.user_uuid!).then(() => {
          // Save operation successful
          setIsSaving(false)
          setActiveProgram(true)
          // NAVIGATION
          goToFitnessViews({ subView: 'fitness' })
        })
      })
      .catch((error) => {
        // Handle errors here
        console.error('Save failed:', error)
        setIsSaving(false)
        setAlertButtonDisabled(false)
        setScheduleButtonDisabled(false)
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
  )

  const handleNotificationStorage = useCallback(
    (notification: string) => {
      if (!calendarData) {
        console.log('no calendar data')
        return
      }

      const programNotifications: NotificationData[] = []

      calendarData.data.forEach((week) => {
        week.trainingDays.forEach((day) => {
          if (day.data) {
            programNotifications.push({
              user_uuid: appStore?.user?.user_uuid!,
              title: 'Hoje é dia de treino',
              body: `Preparada para te desafiares?`,
              date: day.data.date!,
              hour: notification,
              isRecurring: false,
              training_uuid: day.data.training_uuid,
              uuid: day.data.uuid!
            })
          }
        })
      })

      return programNotifications
    },
    [calendarData]
  )

  const handleCallBack = useCallback(
    (pressedDay: DateObject) => {
      if (pressedDay) {
        const trainingDates = handleDaysSelection(pressedDay)
        trainingDatesRef.current = trainingDates

        if (JSON.stringify(trainingDates) !== JSON.stringify(selectedDatesRef.current)) {
          setSelectedDates(trainingDates)
          selectedDatesRef.current = trainingDates

          setScheduleButtonDisabled(false)
          setAlertButtonDisabled(false)
        }
      }
    },
    [handleDaysSelection]
  )

  useEffect(() => {
    if (trainingDatesRef.current) {
      const scheduledNotifications = handleNotificationStorage(notificationHourAlert!)
      setNotifications(scheduledNotifications)
    }
  }, [notificationHourAlert])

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
      onSave={(selectedTime) => handleNotificationSave(selectedTime, setNotificationHourAlert)}
      bottomRef={bottomSheetRef}
      notificationHourAlert={notificationHourAlert}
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
    isSaving,
  }
}
