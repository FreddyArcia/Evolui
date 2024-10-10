import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useAtom } from 'jotai'
import { MutableRefObject, useCallback, useEffect, useRef, useState } from 'react'
import { useBottomSheet } from '@Evolui/design-system'
import { useNavigation } from 'expo-router'
import { calendarFitnessDataAtom } from '@Evolui/store/fitness/calendar'
import { handleCheckIfScheduled } from '../libs/handleCheckIfScheduled'
import { handleScheduleButton } from '../libs/handleScheduleButton'
import moment from 'moment'

export const useFitnessCalendar = () => {
  const [calendarData, setCalendarData] = useAtom(calendarFitnessDataAtom)
  const [scheduleButtonDisabled, setScheduleButtonDisabled] = useState<boolean>(true)
  const [alertButtonDisabled, setAlertButtonDisabled] = useState<boolean>(true)
  const [selectedDates, setSelectedDates] = useState<MarkedDates | undefined>(undefined)
  const [notificationAlert, setNotificationAlert] = useState<string | null>(null)

  const trainingDatesRef = useRef<MarkedDates | undefined>(undefined);
  const selectedDatesRef = useRef<MarkedDates | undefined>(undefined);
  const navigation = useNavigation()

  const checkIfScheduled = handleCheckIfScheduled

  const checkScheduleButtonStatus = useCallback(
    (trainingDatesParam?: MarkedDates, selectedDatesParam?: MarkedDates) =>
      handleScheduleButton({
        calendarData,
        selectedDates: selectedDatesParam ?? selectedDatesRef.current,
        trainingDates: trainingDatesParam ?? trainingDatesRef.current,
        notificationAlert,
      }),
    [calendarData, notificationAlert]
  );

  const handleDaysSelection = useCallback(
    (date: MarkedDates): MarkedDates | undefined => {
      if (!calendarData) {
        console.log('no calendar data');
        return;
      }
      const trainingDates: MarkedDates = {};
      const initialDate = Object.keys(date)[0];
      let currentDate = moment(initialDate);
    
      calendarData.forEach((week) => {
        week.trainingDays.forEach((day) => {
          if (day.data) {
            day.data.date = currentDate.format('YYYY-MM-DD');
            trainingDates[day.data.date] = {
              selected: true,
              selected_color: '#67645E',
            };
          }
            currentDate = currentDate.add(1, 'days');
        });
      });

      return trainingDates;
    },
    [calendarData]
  )

  const handleCallBack = useCallback(
    (markedDates: MarkedDates, selectedDaysArray: DateObject[]) => {
        console.log(markedDates)
      /* if (Object.keys(markedDates).length > 0) {
        const trainingDates = handleDaysSelection(markedDates);

        if (JSON.stringify(trainingDates) !== JSON.stringify(selectedDatesRef.current)) {
          setSelectedDates(trainingDates);
          trainingDatesRef.current = trainingDates;          
        }
      } */
    },
    [handleDaysSelection, checkScheduleButtonStatus]
  );

  useEffect((() => {


    const isDisabled = checkScheduleButtonStatus(trainingDatesRef.current, selectedDatesRef.current);
    
    setScheduleButtonDisabled(isDisabled);

    selectedDatesRef.current = trainingDatesRef.current;

  }),[trainingDatesRef.current])

  useEffect(() => {
    if (calendarData && calendarData.length > 0) {
      const isScheduled = checkIfScheduled(calendarData);
      // ...additional logic...
    }
  }, []);

  return {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    handleCallBack,
  }
}
