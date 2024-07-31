import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Button, Icon, Spacer, Text, shadows, switchColor } from '@Evolui/design-system'
import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { CalendarAtom } from '@Evolui/components/atoms/calendar'
import { useState } from 'react'
import { DateObject, MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { ButtonAtom } from '@Evolui/components/atoms/button'
import { Dimensions } from 'react-native'

export const TrainingCalendar = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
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
      topColor="body_secondary_bg"
      cta={
        <Box width={'100%'} px={20} mb={8} zIndex={1}>
          <Button.Primary onPress={() => handlSave()} style={{ width: '100%' }}>
            Guardar
          </Button.Primary>
        </Box>
      }
    >
      <Box  >
        <LandingHeader
          title={<Text.H1Bold textAlign="center">Agendar treino</Text.H1Bold>}
          tools={
            <ButtonAtom variant="link" onPress={() => {}} style={{ padding: 8 }}>
              <Icon name="add-fill" size={24} />
            </ButtonAtom>
          }
        />
        <Box p={16} width={'100%'}>
          <CalendarAtom defaultMarkedDates={selectedDates} onCallBack={handleCallBack} />
        </Box>
      </Box>
      <Spacer y={60} />
    </StandardView>
  )
}
