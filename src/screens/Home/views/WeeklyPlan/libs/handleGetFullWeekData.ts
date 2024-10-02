import { data } from '../../../../../api/firestore/plans/data/test-plans.json'
import { PlanData } from '@Evolui/api/firestore/plans/type'

interface HandleGetFullWeekDataProps {
  startingDay: string | undefined
}

export const handleGetFullWeekData = ({
  startingDay,
}: HandleGetFullWeekDataProps): PlanData[] | undefined => {
  if (!startingDay) {
    console.error('Starting day is undefined')
    return
  }
  const range = getWeekRange(startingDay)

  const weekData = data.filter((item) => range.includes(item.date))
  //console.log(weekData)

  return weekData
}

const getWeekRange = (startingDate: string): string[] => {
  const startDate = new Date(startingDate)
  const weekRange = []

  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startDate)
    currentDate.setDate(startDate.getDate() + i)
    weekRange.push(currentDate.toISOString().split('T')[0])
  }

  return weekRange
}
