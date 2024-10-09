import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'

export const handleCheckIfScheduled = (
  calendarData: FilteredTrainingDayData[]
): boolean | undefined => {
  if (!calendarData) {
    console.log('no data to check')
    return
  }

  return calendarData.some((entry) => entry.trainingDays.some((day) => day.data?.date))

}
