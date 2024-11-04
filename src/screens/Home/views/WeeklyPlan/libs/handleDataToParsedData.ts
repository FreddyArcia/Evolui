interface ParsedData {
  firstDay?: string; // Add more properties as needed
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
      parsedData = JSON.parse(dataToParse)
    } catch (error) {
      console.error('Failed to parse data:', error)
    }
  }
  return parsedData
}
