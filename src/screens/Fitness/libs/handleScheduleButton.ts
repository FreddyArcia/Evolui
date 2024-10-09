import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

/* 
Handle the status of the scheduling button (disabled or enabled), accordingly to different conditions (specified in the logs)
Uses two helper functions, one to compare dates and another to compare notifications
*/

interface HandleScheduleButtonProps {
  calendarData: FilteredTrainingDayData[] | null
  trainingDates?: MarkedDates
  selectedDates?: MarkedDates
  notificationAlert: string | null
}

export const handleScheduleButton = ({
  calendarData,
  selectedDates,
  trainingDates,
  notificationAlert,
}: HandleScheduleButtonProps): boolean => {
  // Condition 1: No calendarData, no selectedDates, no trainingDates => return true
  if (!calendarData && !selectedDates && !trainingDates) {
    console.log('Condition 1 met: No calendarData, no selectedDates, no trainingDates. Returning true.');
    return true;
  }

  // Condition 2: No calendarData, but selectedDates or trainingDates exist => return false
  if (!calendarData && (selectedDates || trainingDates)) {
    console.log('Condition 2 met: No calendarData, but selectedDates or trainingDates exist. Returning false.');
    return false;
  }

  // Condition 3: CalendarData exists, no selectedDates, trainingDates exist => return true
  if (calendarData && !selectedDates && trainingDates) {
    console.log('Condition 3 met: CalendarData exists, no selectedDates, trainingDates exist. Returning true.');
    return true;
  }

  // Condition 4: CalendarData exists, selectedDates are the same as trainingDates => return true
  if (
    calendarData &&
    selectedDates &&
    trainingDates &&
    compareDates(selectedDates, trainingDates)
  ) {
    console.log('Condition 4 met: CalendarData exists, selectedDates are the same as trainingDates. Returning true.');
    return true;
  }

  // Condition 5: CalendarData exists, selectedDates are different from trainingDates => return false
  if (
    calendarData &&
    selectedDates &&
    trainingDates &&
    !compareDates(selectedDates, trainingDates)
  ) {
    console.log('Condition 5 met: CalendarData exists, selectedDates are different from trainingDates. Returning false.');
    return false;
  }

  // Additional Case: CalendarData exists, selectedDates exist, but trainingDates do not => return false
  if (calendarData && selectedDates && !trainingDates) {
    console.log('Additional case met: CalendarData exists, selectedDates exist, but trainingDates do not. Returning false.');
    return false;
  }

  // Additional Case: CalendarData exists, no selectedDates, no trainingDates => return true
  if (calendarData && !selectedDates && !trainingDates) {
    console.log('Additional case met: CalendarData exists, no selectedDates, no trainingDates. Returning true.');
    return true;
  }

  // Default Case: Return false if none of the above conditions are met
  console.log('Default case reached. Returning false.');
  return false;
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
