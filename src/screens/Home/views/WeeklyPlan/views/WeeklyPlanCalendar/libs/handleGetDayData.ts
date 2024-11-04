import { DayData, PlanData } from '@Evolui/api/firestore/plans/type'
import { DateObject } from '@Evolui/components/atoms/calendar/type'

export const handleGetDayData = (data: PlanData[], day: DateObject): DayData => {
  const year = day.year
  const month = String(day.month).padStart(2, '0') // Assuming day.month is 1-based (1-12)
  const date = String(day.day).padStart(2, '0')

  const dateInfo = {
    day: date,
    month: month,
    year: year
  }
  const dateString = `${year}-${month}-${date}` // 'YYYY-MM-DD'

  const filteredData = data.find((item) => item.date === dateString)

  const dateObj = new Date(dateString)

  const dayOfWeekNumber = dateObj.getDay()

  const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
  const weekDay = days[dayOfWeekNumber]

  return {
    filteredData,
    weekDay,
    dateInfo
  }
}
