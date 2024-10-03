import { PlanData } from '@Evolui/api/firestore/plans/type'
import { DateObject } from '@Evolui/components/atoms/calendar/type'

export const handleGetDayData = (data: PlanData[], day: DateObject) => {
  const year = day.year
  const month = String(day.month).padStart(2, '0') // Assuming day.month is 1-based (1-12)
  const date = String(day.day).padStart(2, '0')

  const dateString = `${year}-${month}-${date}` // 'YYYY-MM-DD'

  // Find the data item that matches the date string
  return data.find((item) => item.date === dateString)
}
