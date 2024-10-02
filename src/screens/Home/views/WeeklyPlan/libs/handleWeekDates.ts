
export const handleWeekDates = ( startingDay: Date) => {
  if (!startingDay) {
    console.log('Invalid data, expected an array of at least 7 items.');
    return 'Invalid week data'; // Fallback return in case of error
  }

  const range = getWeekRange(startingDay);

  const firstDay = handleWeekDay(range[0])
  const lastDay = handleWeekDay(range[6])

  return `${firstDay} - ${lastDay}`;
};

const getWeekRange = (startingDate: Date): string[] => {
  const weekRange = []

  for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startingDate)
      currentDate.setDate(startingDate.getDate() + i)
      weekRange.push(currentDate.toISOString().split('T')[0])
  }

  return weekRange
}

const handleWeekDay = (date: string) => {
  
  const month = new Date(date).toLocaleString('pt-PT', { month: 'short' })
  const formattedMonth = month.endsWith('.') ? month.slice(0, -1) : month
  const day = date.split('-')[2]
  
  return `${day} ${formattedMonth}`
}
