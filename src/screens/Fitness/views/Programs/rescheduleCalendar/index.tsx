import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, CalendarAtom, IconAtom } from '@Evolui/components/atoms'
import CancelActiveProgram from '@Evolui/components/atoms/alert/cancelActiveProgram'
import CancelNotification from '@Evolui/components/atoms/alert/cancelNotification'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Center, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useFitnessRescheduleCalendar } from '@Evolui/screens/Fitness/hooks/useFitnessRescheduleCalendar'
import { ActivityIndicator, Dimensions, Pressable } from 'react-native'

export const FitnessRescheduleCalendar = ({ program_uuid }: { program_uuid: string }) => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const {
    selectedDates,
    alertButtonDisabled,
    scheduleButtonDisabled,
    /* handleCallBack,*/
    handlePress,
    bottomSheet,
    isSaving,
    cancelProgramPopUp,
    cancelNotificationPopUp,
    handleCancelProgramPopUp,
    handleCancelSchedulePopUp,
    handleCancelation,
    handleScheduleCancel,
    handleUpdateAction,
  } = useFitnessRescheduleCalendar(program_uuid)

  return (
    <StandardView
      topColor="body_secondary_bg"
      cta={
        !isSaving && ( // Hide CTA when saving
          <Box width={'100%'} px={20} mb={8} zIndex={1} style={{ gap: 12, paddingBottom: 24 }}>
            <ButtonAtom
              variant={'primary'}
              disabled={scheduleButtonDisabled}
               onPress={() => (!scheduleButtonDisabled ? handleUpdateAction() : null)}
              style={{ width: '100%' }}
            >
              Guardar
            </ButtonAtom>
            <Pressable
              style={{
                paddingVertical: 10,
                paddingHorizontal: 8,
                gap: 10,
                justifyContent: 'center',
              }}
              onPress={() => handleCancelProgramPopUp(true)}
            >
              <Text fontSize={14} style={{ color: '#DE3730' }} textAlign="center">
                Desativar programa
              </Text>
            </Pressable>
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
          <Box
            style={{
              gap: 32,
            }}
          >
            <LandingHeader
              title={<Text.H3Bold textAlign="center">Reagendar programa</Text.H3Bold>}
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
            <Box
              style={{
                display: 'flex',
                paddingHorizontal: 16,
                alignItems: 'center',
                flex: 1,
                alignSelf: 'stretch',
              }}
            >
              <Text fontSize={16} style={{ color: '#ABABA9' }} textAlign="center">
                Seleciona um dia para reagendar a continuação do programa.
              </Text>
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
          {bottomSheet}
          {cancelProgramPopUp && (
            <CancelActiveProgram
              isVisible={cancelProgramPopUp}
              onClose={() => handleCancelProgramPopUp(false)}
              onConfirm={handleCancelation}
            />
          )}
          {cancelNotificationPopUp &&(
            <CancelNotification
            isVisible={cancelNotificationPopUp}
            onClose={() => handleCancelSchedulePopUp(false)}
            onConfirm={handleScheduleCancel}
            />
          )}
        </>
      )}
    </StandardView>
  )
}
