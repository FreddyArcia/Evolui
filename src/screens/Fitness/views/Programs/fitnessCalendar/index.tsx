import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useColorScheme } from '@Evolui/contexts'
import { ActivityIndicator, Dimensions } from 'react-native'
import { Box, Center, Loader, switchColor, Text } from '@Evolui/design-system'
import { ButtonAtom, CalendarAtom, IconAtom } from '@Evolui/components/atoms'
import { LandingHeader } from '@Evolui/components'
import { useFitnessCalendar } from '@Evolui/screens/Fitness/hooks/useFitnessCalendar'

export const FitnessCalendar = ({program_uuid}:{program_uuid: string}) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    handleCallBack,
    handlePress,
    bottomSheet,
    handleSaveAction,
    isSaving,
  } = useFitnessCalendar(program_uuid)

  return (
    <StandardView
    topColor="body_secondary_bg"
    cta={
      !isSaving && ( // Hide CTA when saving
        <Box width={'100%'} px={20} mb={8} zIndex={1}>
          <ButtonAtom
            variant={'primary'}
            disabled={scheduleButtonDisabled}
            onPress={() => (!scheduleButtonDisabled ? handleSaveAction() : null)}
            style={{ width: '100%' }}
          >
            Agendar
          </ButtonAtom>
        </Box>
      )
    }
  >
    {isSaving ? (
      // Display Loader when saving
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
        <ActivityIndicator
            color={switchColor(colorScheme, 'brand_primary_color')}
            size={'large'}
          />
        </Box>
      </Center>
    ) : (
      // Display your usual content when not saving
      <>
        <Box>
          <LandingHeader
            title={<Text.H3Bold textAlign="center">Início do programa</Text.H3Bold>}
            tools={
              <ButtonAtom
                variant="icon"
                disabled={alertButtonDisabled}
                onPress={!alertButtonDisabled ? handlePress : undefined}
              >
                <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
              </ButtonAtom>
            }
          />
          <Box p={16} width={'100%'}>
            <CalendarAtom
              defaultMarkedDates={selectedDates}
              disablePastDates={true}
              persistentData={true}
              onDayPress={handleCallBack}
            />
          </Box>
        </Box>
        {bottomSheet}
      </>
    )}
  </StandardView>
  )
}
