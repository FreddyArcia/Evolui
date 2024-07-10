import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Button, Spacer, Text, shadows, switchColor } from '@Evolui/design-system'
import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { CalendarAtom } from '@Evolui/components/atoms/calendar'
import { useState } from 'react'
import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'

export const TrainingCalendar = () => {
  const { colorScheme } = useColorScheme()
  const [selectedDates, _setSelectedDates] = useState<MarkedDates>({
    '2024-07-10': {},
    '2024-07-15': {},
    '2024-07-18': {},
  })
  const handlSave = () => {
    console.log('TrainingCalendar')
  }

  const handleCallBack = (_markedDates: MarkedDates, selectedDaysArray: DateObject[]) => {
    console.log('Selected Days Array:', selectedDaysArray.length)
  }
  return (
    <StandardView
      topColor="body_primary_bg"
      cta={
        <Box width={'100%'} px={20} mb={8} zIndex={1}>
          <Button.Primary onPress={() => handlSave()} style={{ width: '100%' }}>
            Começar
          </Button.Primary>
        </Box>
      }
    >
      <Box backgroundColor={switchColor(colorScheme, 'body_primary_bg')}>
        <LandingHeader title={<Text.H2Bold textAlign="center">Agendar treino</Text.H2Bold>} />
      </Box>
      <Box p={16} width={'100%'}>
        <CalendarAtom defaultMarkedDates={selectedDates} onCallBack={handleCallBack} />
      </Box>
      <Spacer y={60} />
    </StandardView>
  )
}
