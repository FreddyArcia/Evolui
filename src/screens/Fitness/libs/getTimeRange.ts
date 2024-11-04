import { ProgramLevelDay, ProgramLevelWeek } from '@Evolui/api/strapi/programs/type'

// Función para calcular el rango de valores de Time
export function getTimeRange(weeks: ProgramLevelWeek[]): string | null {
  let minTime: number | null = null
  let maxTime: number | null = null

  for (const program of weeks) {
    for (const day of Object.keys(program) as Array<keyof ProgramLevelDay>) {
      const trainingData = program[day].data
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

  if (minTime !== null && maxTime !== null) {
    if (minTime === maxTime) {
      return `${minTime}`
    } else {
      return `${minTime} - ${maxTime}`
    }
  }

  return null
}
