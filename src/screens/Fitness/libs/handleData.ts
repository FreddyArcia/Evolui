import { ProgramTrainingData } from '@Evolui/api/firestore/fitness/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

export const handleData = (data: ProgramTrainingData[]) => {
  const dates = {} as MarkedDates

  data.forEach((day) => {
    if (day.data.training.data?.date) {
      const newKey: string = day.data.training.data?.date

      dates[newKey] = {
        selected: true,
        selected_color: '#AFABA4',
        custom_color: '#CBC6BE',
        is_done: day.data.training.data?.is_done ?? false,
      }
    }
  })

  const processedNotification =
    data.find((day) => {
      console.log('Day:', day) // Check if day is null or valid
      return day != null && day.notificationData?.hour
    })?.notificationData?.hour || ''
    
  console.log('$$$$$', processedNotification)
  return { dates, processedNotification }
}
