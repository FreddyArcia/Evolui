import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export function getWeeksRange(program: ProgramPopulate): string | null {
  let minWeeks: number | null = null
  let maxWeeks: number | null = null

  const levels = [
    ...program.attributes.beginner_level,
    ...program.attributes.middle_level,
    ...program.attributes.advanced_level,
  ]

  for (const level of levels) {
    
    const weekCount = level.Week.length

    
    if (minWeeks === null || weekCount < minWeeks) {
      minWeeks = weekCount
    }
    if (maxWeeks === null || weekCount > maxWeeks) {
      maxWeeks = weekCount
    }
  }

  if (minWeeks !== null && maxWeeks !== null) {
    if (minWeeks === maxWeeks) {
      return `${minWeeks}`
    } else {
      return `${minWeeks} - ${maxWeeks}`
    }
  }

  return null
}
