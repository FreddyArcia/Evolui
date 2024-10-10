import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useColorScheme } from '@Evolui/contexts'
import { Dimensions } from 'react-native'
import { Box, Text } from '@Evolui/design-system'
import { ButtonAtom, CalendarAtom, IconAtom } from '@Evolui/components/atoms'
import { LandingHeader } from '@Evolui/components'
import { useState } from 'react'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { useFitnessCalendar } from '@Evolui/screens/Fitness/hooks/useFitnessCalendar'

export const FitnessCalendar = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    handleCallBack,
  } = useFitnessCalendar()

  return (
    <StandardView
      topColor="body_secondary_bg"
      cta={
        <Box width={'100%'} px={20} mb={8} zIndex={1}>
          <ButtonAtom
            variant={'primary'}
            disabled={scheduleButtonDisabled}
            onPress={() => (!scheduleButtonDisabled ? undefined : null)}
            style={{ width: '100%' }}
          >
            Agendar
          </ButtonAtom>
        </Box>
      }
    >
      <Box>
        <LandingHeader
          title={<Text.H3Bold textAlign="center">Início do programa</Text.H3Bold>}
          tools={
            <ButtonAtom variant="icon" disabled={true} onPress={undefined}>
              <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
            </ButtonAtom>
          }
        />
        <Box p={16} width={'100%'}>
          <CalendarAtom defaultMarkedDates={selectedDates ?? {}} onCallBack={handleCallBack} persistentData={true}/>
        </Box>
      </Box>
      {/* {bottomSheet} */}
    </StandardView>
  )

  
     {/* <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box> */} 
  
}
