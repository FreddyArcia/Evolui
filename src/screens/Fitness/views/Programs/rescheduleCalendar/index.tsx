import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, CalendarAtom, IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Center, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useFitnessRescheduleCalendar } from '@Evolui/screens/Fitness/hooks/useFitnessRescheduleCalendar'
import { ActivityIndicator, Dimensions } from 'react-native'

export const FitnessRescheduleCalendar = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    /* handleCallBack,
    handlePress,
    bottomSheet,
    handleSaveAction, */
    isSaving,
  } = useFitnessRescheduleCalendar()

  return (
    <StandardView
      topColor="body_secondary_bg"
      cta={
        /* !isSaving && */ // Hide CTA when saving
        <Box width={'100%'} px={20} mb={8} zIndex={1}>
          <ButtonAtom
            variant={'primary'}
            disabled={scheduleButtonDisabled}
            /* onPress={() => {}} */
            style={{ width: '100%' }}
          >
            Agendar
          </ButtonAtom>
        </Box>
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
              title={<Text.H3Bold textAlign="center">Reagendar programa</Text.H3Bold>}
              tools={
                <ButtonAtom variant="icon" disabled={alertButtonDisabled} onPress={undefined}>
                  <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
                </ButtonAtom>
              }
            />
            <Box>
              <Text>Seleciona um dia para reagendar a continuação do programa.</Text>
            </Box>
            <Box p={16} width={'100%'}>
              <CalendarAtom
                defaultMarkedDates={selectedDates}
                disablePastDates={true}
                persistentData={true}
                /*onDayPress={handleCallBack}*/
              />
            </Box>
          </Box>
          {/* {bottomSheet} */}
        </>
      )}
      <Box>
        <Text>
            Desativar programa
        </Text>
      </Box>
    </StandardView>
  )
}
