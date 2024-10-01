interface ParsedData {
  daysOfWeek: number[]
  month: string
}

interface HandleWeekDatesProps {
  data: ParsedData | undefined
}

export const handleWeekDates = ({ data }: HandleWeekDatesProps) => {
  if (!data) {
    console.log('no data available')
    return
  }
  //console.log(data)
  const firstDay = handleWeekDay(data.daysOfWeek[0])
  const lastDay = handleWeekDay(data.daysOfWeek[6])
  const month = data.month

  return `${firstDay} ${month} - ${lastDay} ${month}`
}

const handleWeekDay = (day: number) => {
  return day < 10 ? '0' + day : day.toString()
}
