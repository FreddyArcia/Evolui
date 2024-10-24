import { TrainingDayData } from '@Evolui/api/strapi/programs/type';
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
  data: TrainingDayData[]
): { dates: MarkedDates; processedNotification: string } => {
  const dates = {} as MarkedDates

  data.forEach((training) => {
    if (training.data?.date) {
      const newKey: string = training.data?.date

      dates[newKey] = {
        selected: true,
        selected_color: '#67645E',
        is_done: training.data?.is_done ?? false,
      }
    }
  })

  const processedNotification =
    data.find((training) => {
      return training != null && training.notificationData?.hour
    })?.notificationData?.hour || ''
    
  return { dates, processedNotification }
}
