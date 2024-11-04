import { PlanData, Training } from '@Evolui/api/firestore/plans/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

/* 
Helper function for the transformation and deconstruction of data received by JOTAI to the same structure interpreted by the calendar plus the notification alerts:

JOTAI STRUCTURE (example):
{
  "id": 1,
  "date": "2024-09-11",
  "notification": "22:00"
}

MARKED DATE STRUCTURE (example):
{
  "2024-09-11":{
    selected: true,
    selected_color: '67645E'
  }
}

NOTIFICATION ALERT STRUCTURE (example):
"22:00"

The output of this function is an object { dates, notification }, with the following structure:
{
  dates: {
    "2024-09-11":{
      selected: true,
      selected_color: '67645E'
    }
  },
  notification: "22:00"
}
*/

export const handleDataToMarkedDate = (
  data: PlanData[]
): { dates: MarkedDates; trainings: Training[]; notification: string } => {
  const filteredData = data.filter((entry) => entry.trainings && entry.trainings.length > 0)

  const dates = filteredData.reduce((acc, entry) => {
    if (entry.date) {
      const newDate: string = entry.date

      acc[newDate] = {
        selected: true,
        selected_color: '#67645E',
      }
    }
    return acc
  }, {} as MarkedDates)

  const notificationEntry = filteredData.find(
    (entry) => entry.notification && entry.notification.length > 0
  )

  const notification: string =
    notificationEntry && typeof notificationEntry.notification === 'string'
      ? notificationEntry.notification
      : ''

  const trainings: Training[] = filteredData.flatMap((entry) => entry.trainings || [])

  return { dates, trainings, notification }
}
