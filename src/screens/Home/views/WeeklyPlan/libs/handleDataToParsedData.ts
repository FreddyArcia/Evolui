interface ParsedData {
  daysOfWeek: number[]
  month: string
}

interface HandleDataToParsedDataProps {
  dataToParse: string | string[] | undefined
}

export const handleDataToParsedData = ({ dataToParse }: HandleDataToParsedDataProps): ParsedData | undefined => {
  if (!dataToParse) {
    console.log('no data to parse')
    return
  }

  let parsedData: ParsedData | undefined

  if (typeof dataToParse === 'string') {
    try {
      parsedData = JSON.parse(dataToParse) as ParsedData
    } catch (error) {
      console.error('Failed to parse data:', error)
    }
  }
  return parsedData
}
