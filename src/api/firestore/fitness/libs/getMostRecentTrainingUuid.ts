export const getMostRecentTrainingUuid = (filteredUuids: string[]): string | null => {
    let mostRecentUuid: string | null = null
    let mostRecentDate: Date | null = null
  
    for (const uuid of filteredUuids) {
      const date = parseTrainingUuidDate(uuid)
      if (!date) continue
  
      if (!mostRecentDate || date > mostRecentDate) {
        mostRecentDate = date
        mostRecentUuid = uuid
      }
    }
  
    return mostRecentUuid
  }
  
  /**
   * Parses a training UUID to extract the datetime.
   *
   * @param trainingUuid - The training UUID string.
   * @returns A Date object representing the datetime in the UUID, or null if parsing fails.
   */
  const parseTrainingUuidDate = (trainingUuid: string): Date | null => {
    // Expected format: prefix-Month-Day-Year-Hour-Minute-Second-001
    const parts = trainingUuid.split('-')
  
    if (parts.length < 7) {
      console.error(`Invalid trainingUuid format: ${trainingUuid}`)
      return null
    }
  
    const monthStr = parts[1]
    const day = parseInt(parts[2], 10)
    const year = parseInt(parts[3], 10)
    const hour = parseInt(parts[4], 10)
    const minute = parseInt(parts[5], 10)
    const second = parseInt(parts[6], 10)
  
    // Map month abbreviations to month numbers (0-based for JavaScript Date)
    const monthMap: { [key: string]: number } = {
      Jan: 0,
      Feb: 1,
      Mar: 2,
      Apr: 3,
      May: 4,
      Jun: 5,
      Jul: 6,
      Aug: 7,
      Sep: 8,
      Oct: 9,
      Nov: 10,
      Dec: 11,
    }
  
    const month = monthMap[monthStr]
  
    if (month === undefined) {
      console.error(`Invalid month in trainingUuid: ${trainingUuid}`)
      return null
    }
  
    return new Date(year, month, day, hour, minute, second)
  }