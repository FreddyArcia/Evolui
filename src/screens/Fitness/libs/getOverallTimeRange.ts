import { ProgramLevelDay, ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export function getOverallTimeRange(program: ProgramPopulate): string | null {
  let minTime: number | null = null
  let maxTime: number | null = null

  const levels = [
    ...program.attributes.beginner_level,
    ...program.attributes.middle_level,
    ...program.attributes.advanced_level,
  ]

  for (const level of levels) {
    for (const week of level.Week) {
      for (const day of Object.keys(week) as Array<keyof ProgramLevelDay>) {
        const trainingData = week[day].data
        if (trainingData && trainingData.attributes.Time !== undefined) {
          const time = trainingData.attributes.Time

          if (minTime === null || time < minTime) {
            minTime = time
          }
          if (maxTime === null || time > maxTime) {
            maxTime = time
          }
        }
      }
    }
  }

  if (minTime !== null && maxTime !== null) {
    if (minTime === maxTime) {
      return `${minTime}`
    } else {
      return `${minTime} - ${maxTime}`
    }
  }

  return null
}
