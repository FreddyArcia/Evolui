import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useColorScheme } from '@Evolui/contexts'
import { Dimensions } from 'react-native'
import { Box, Text } from '@Evolui/design-system'
import { ButtonAtom, CalendarAtom } from '@Evolui/components/atoms'
import { LandingHeader } from '@Evolui/components'
import { useWeeklyPlanCalendar } from './hooks/useWeeklyPlanCalendar'
import { IconAtom } from '@Evolui/components/atoms'

export const WeeklyPlanCalendar = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const {
    /* handleSaveAction ,*/ /* handleCallBack, */ handleDayPress,
    bottomSheet,
    alertButtonDisabled,
    scheduleButtonDisabled,
    selectedDates,
    calendarData,
    previousSelectedDatesRef,
  } = useWeeklyPlanCalendar()

  return (
    <StandardView topColor="body_secondary_bg">
      <Box>
        <LandingHeader title={<Text.H3Bold textAlign="center">Plano</Text.H3Bold>} />
        <Box p={16} width={'100%'}>
          <CalendarAtom
            defaultMarkedDates={selectedDates!}
            {...{
              onDayPress: handleDayPress,
              markedDates: selectedDates ?? undefined,
            }}
          />
        </Box>
      </Box>
      {bottomSheet}
    </StandardView>
  )
}
