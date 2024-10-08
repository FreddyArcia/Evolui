import { ProgramLevelDay, ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export function getTrainingDaysRange(program: ProgramPopulate): string | null {
  let minDays: number | null = null
  let maxDays: number | null = null

  const levels = [
    ...program.attributes.beginner_level,
    ...program.attributes.middle_level,
    ...program.attributes.advanced_level,
  ]

  for (const level of levels) {
    for (const week of level.Week) {
      let daysWithData: number = 0

      for (const day of Object.keys(week) as Array<keyof ProgramLevelDay>) {
        const trainingData = week[day].data
        if (trainingData?.attributes) {
          daysWithData++
        }
      }

      if (daysWithData > 0) {
        if (minDays === null || daysWithData < minDays) {
          minDays = daysWithData
        }
        if (maxDays === null || daysWithData > maxDays) {
          maxDays = daysWithData
        }
      }
    }
  }

  if (minDays !== null && maxDays !== null) {
    if (minDays === maxDays) {
      return `${minDays}`
    } else {
      return `${minDays} - ${maxDays}`
    }
  }

  return null
}
