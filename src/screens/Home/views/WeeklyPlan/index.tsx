import { StandardView } from '@Evolui/design-system/components/StandardView'
import { useColorScheme } from '@Evolui/contexts'
import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { Box, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { useLocalSearchParams } from 'expo-router'
import { handleDataToParsedData } from './libs/handleDataToParsedData'
import { handleWeekDates } from './libs/handleWeekDates'

export const WeeklyPlanScreen = () => {
  const { colorScheme } = useColorScheme()
  const { goToHomeViews } = useNavigateTo()

  const handleDataToParsed = handleDataToParsedData
  const handleDates = handleWeekDates

  const weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
  
  const { data } = useLocalSearchParams()

  const parsedData = handleDataToParsed({ dataToParse: data })

  console.log(data)

  // const week = handleDates({ data: parsedData })

  return (
    <StandardView
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <Box style={{ display: 'flex', gap: 32 }}>
        <Box>
          <LandingHeader
            title={<Text.H1Bold textAlign="center">Plano</Text.H1Bold>}
            tools={
              <ButtonAtom
                variant="icon"
                onPress={() =>
                  goToHomeViews({ subView: 'weeklyPlan', nestedView: 'weeklyPlanCalendar' })
                }
              >
                <Icon name="calendar-line" size={24} />
              </ButtonAtom>
            }
          />
        </Box>
        <Box style={{ paddingHorizontal: 16, gap: 8 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Box style={{ padding: 6 }}>
              <Text.H4>week</Text.H4>
            </Box>
            <Box style={{ flexDirection: 'row', alignItems: 'center', padding: 4 }}>
              <Icon
                name="arrow-left-s-line"
                size={24}
                color={switchColor(colorScheme, 'btn_primary_bg')}
                style={{ padding: 4 }}
              />

              <Icon
                name="arrow-right-s-line"
                size={24}
                color={switchColor(colorScheme, 'btn_primary_bg')}
                style={{ padding: 4 }}
              />
            </Box>
          </Row>
          <Box style={{ gap: 16 }}>
            {weekDays.map((day) => (
              <Row
                key={day}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 16,
                }}
              >
                <Text fontSize={16}>{day}</Text>
                <Box style={{ flex: 1 }}></Box>
                <ButtonAtom variant="icon" onPress={() => console.log(`Notification for ${day}`)}>
                  <IconAtom name="bell-notification-evolui" size={24} color="#67645E" />
                </ButtonAtom>
                <ButtonAtom variant="icon" onPress={() => console.log(`Add action for ${day}`)}>
                  <Icon name="add-line" size={24} color="#67645E" />
                </ButtonAtom>
              </Row>
            ))}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
