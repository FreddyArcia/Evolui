import { ScheduleEntry } from '@Evolui/api/training/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { handleDataToMarkedDate } from './handleDataToMarkedDate'

/* 
Handle the status of the scheduling button (disabled or enabled), accordingly to different conditions (specified in the logs)
Uses two helper functions, one to compare dates and another to compare notifications
*/

interface HandleScheduleButtonProps {
  calendarData: ScheduleEntry[] | null
  markedDates?: MarkedDates
  notificationHourAlert: string | null
}

export const handleScheduleButton = ({
  calendarData,
  markedDates,
  notificationHourAlert,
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
      if (compareNotifications(notificationHourAlert ?? '', handledData.notification)) {
        console.log('Calendar data and selected dates/notifications are the same')
        return true
      }
      console.log('Dates are the same, but notification is different')
      return false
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

const compareNotifications = (savedTime: string, currentTime: string): boolean => {
  if (savedTime !== currentTime) {
    return false
  }
  return true
}
