import { ProgramTrainingData } from '@Evolui/api/firestore/fitness/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

export const handleData = (data: ProgramTrainingData[]) => {
  const dates = {} as MarkedDates

  console.log('$$$$$$', data[0].data.training)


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

  console.log('#######', dates)

  
  const processedNotification = data.find(day => day != null)?.data.training.data?.notification || ''

  return { dates, processedNotification }
}
