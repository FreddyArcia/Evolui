import { StandardView } from '@Evolui/design-system/components/StandardView'
import { Box, Center, Icon, Spacer, Text, fontSizes, shadows, switchColor } from '@Evolui/design-system'
import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import React from 'react'
import { ActivityIndicator, Dimensions, GestureResponderEvent } from 'react-native'
import { IconAtom, ButtonAtom, CalendarAtom } from '@Evolui/components/atoms'
import { useTrainingCalendar } from './hooks/useTrainingCalendar'
import { handleScheduleButton } from './libs/handleScheduleButton'

export const TrainingCalendar = () => {
  const { colorScheme } = useColorScheme()
  const { height } = Dimensions.get('window')
  const {
    handleSaveAction,
    handleCallBack,
    handlePress,
    bottomSheet,
    alertButtonDisabled,
    scheduleButtonDisabled,
    selectedDates,
    isSaving,
    calendarData,
    previousSelectedDatesRef,
  } = useTrainingCalendar()

  return (
    <StandardView
      topColor="body_secondary_bg"
      cta={
        !isSaving && (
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
        <Center height={'100%'}>
          <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
            <ActivityIndicator
              color={switchColor(colorScheme, 'brand_primary_color')}
              size={'large'}
            />
          </Box>
        </Center>
      ) : (
        <>
          <Box>
            <LandingHeader
              title={<Text.H3Bold textAlign="center">Agendar treino</Text.H3Bold>}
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
                isolatedTrainings={true}
                onDayPress={handleCallBack}
              />
            </Box>
          </Box>
          <Spacer y={60} />
          {bottomSheet}
        </>
      )}
    </StandardView>
  )
}
