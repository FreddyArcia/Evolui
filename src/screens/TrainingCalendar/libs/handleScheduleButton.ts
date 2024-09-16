import { ScheduleEntry } from '@Evolui/api/training/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { handleDataToMarkedDate } from './handleDataToMarkedDate'

interface HandleScheduleButtonProps {
  //previousSelectedDatesRef: React.MutableRefObject<MarkedDates | null>
  calendarData: ScheduleEntry[] | null
  //selectedDates: MarkedDates | null
  markedDates?: MarkedDates
}

export const handleScheduleButton = ({
  //previousSelectedDatesRef,
  calendarData,
  //selectedDates,
  markedDates,
}: HandleScheduleButtonProps): boolean => {
  if (!calendarData || calendarData.length === 0) {
    if (!markedDates || Object.keys(markedDates).length === 0) {
      console.log('No calendar data and nothing selected')
      return true
    }

    if (markedDates && Object.keys(markedDates).length > 0) {
      console.log('No calendar data but something selected')
      return false
    }
  }

  if (calendarData) {
    const handledData = handleDataToMarkedDate(calendarData)

    if (!markedDates || Object.keys(markedDates).length === 0) {
      console.log('Calendar data present but no dates selected')
      return false
    }

    if (handledData && compareDates(handledData.dates, markedDates)) {
      console.log('Calendar data and selected dates are the same')
      return true
    }

    if (handledData && !compareDates(handledData.dates, markedDates)) {
      console.log('Calendar data and selected dates are different')
      return false
    }
  }

  console.log('Outside: ' + JSON.stringify(markedDates))
  return true
}

const compareDates = (object1: MarkedDates, object2: MarkedDates): boolean => {
  const keys1 = Object.keys(object1)
  const keys2 = Object.keys(object2)

  if (keys1.length !== keys2.length) {
    return false
  }

  keys1.sort()
  keys2.sort()

  for (let i = 0; i < keys1.length; i++) {
    if (keys1[i] !== keys2[i]) {
      return false
    }
  }

  return true
}
