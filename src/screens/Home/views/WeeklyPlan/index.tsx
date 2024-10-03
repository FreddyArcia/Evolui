import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { ButtonAtom, IconAtom } from '@Evolui/components/atoms'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { Box, Icon, Row, ScrollView, Text, switchColor } from '@Evolui/design-system'
import { useLocalSearchParams } from 'expo-router'
import { handleDataToParsedData } from './libs/handleDataToParsedData'
import { handleWeekDates } from './libs/handleWeekDates'
import { handleGetFullWeekData } from './libs/handleGetFullWeekData'
import { useState } from 'react'
import { CalendarItemList } from './components/CalendarItemList'
import { styles } from '../../styles'
import { useColorScheme } from '@Evolui/contexts'
//import { useActionSheet } from '@expo/react-native-action-sheet'

export const WeeklyPlanScreen = () => {
  const { colorScheme } = useColorScheme()
  const { goToHomeViews } = useNavigateTo()

  const handleDataToParsed = handleDataToParsedData
  const handleDates = handleWeekDates
  const getFullWeekData = handleGetFullWeekData

  const weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

  const { data } = useLocalSearchParams()

  const parsedData = handleDataToParsed({ dataToParse: data })

  const [currentStartDate, setCurrentStartDate] = useState(() => {
    const initialDate = parsedData?.firstDay ? new Date(parsedData.firstDay) : new Date()
    return initialDate
  })

  const handlePreviousWeek = () => {
    const previousWeekStart = new Date(currentStartDate)
    previousWeekStart.setDate(currentStartDate.getDate() - 7)
    setCurrentStartDate(previousWeekStart)
  }

  const handleNextWeek = () => {
    const nextWeekStart = new Date(currentStartDate)
    nextWeekStart.setDate(currentStartDate.getDate() + 7)
    setCurrentStartDate(nextWeekStart)
  }

  const week = handleDates(currentStartDate)

  const fullWeekData =
    getFullWeekData({
      startingDay: currentStartDate.toISOString().split('T')[0],
    }) || []

  //const { showActionSheetWithOptions } = useActionSheet()

  const handleItemPress = (dayIndex: number) => {
    console.log(`Item pressed for day index: ${dayIndex}`) // Debugging line

    const options = ['Ver treino', 'Retirar do plano', 'Cancelar']
    const cancelButtonIndex = 2
    // showActionSheetWithOptions({ options, cancelButtonIndex }, (buttonIndex) => {
    //   if (buttonIndex === 0) {
    //     console.log(`View action for ${weekDays[dayIndex]}`)
    //     // Add your view logic here
    //   } else if (buttonIndex === 1) {
    //     console.log(`Remove action for ${weekDays[dayIndex]}`)
    //     // Add your remove logic here
    //   }
    // })
  }

  console.log(fullWeekData)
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
          <Row
            style={{
              justifyContent: 'space-between',
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'stretch',
              borderRadius: 12,
              gap: 8,
              paddingHorizontal: 8,
            }}
          >
            <Box style={{ padding: 6 }}>
              <Text.H4>{week}</Text.H4>
            </Box>
            <Box style={{ flexDirection: 'row', alignItems: 'center', padding: 4 }}>
              <ButtonAtom
                variant="icon"
                onPress={handlePreviousWeek}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <Icon
                  name="arrow-left-s-line"
                  size={24}
                  color={switchColor(colorScheme, 'btn_primary_bg')}
                  style={{
                    gap: 8,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                />
              </ButtonAtom>
              <ButtonAtom
                variant="icon"
                onPress={handleNextWeek}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 4,
                  gap: 10,
                }}
              >
                <Icon
                  name="arrow-right-s-line"
                  size={24}
                  color={switchColor(colorScheme, 'btn_primary_bg')}
                  style={{
                    padding: 4,
                    gap: 8,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                />
              </ButtonAtom>
            </Box>
          </Row>
          <Box>
            {weekDays.map((day, index) => (
              <Box
                key={index + 1}
                style={{
                  display: 'flex',
                  paddingBottom: 16,
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 16,
                }}
              >
                <Row
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: 16,
                    borderBottomWidth: 1,
                    borderBottomColor: '#E3E2DF',
                  }}
                >
                  <Box
                    style={{
                      display: 'flex',
                      width: 40,
                      height: 46,
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                      gap: 16,
                    }}
                  >
                    <Text fontSize={16}>{day}</Text>
                  </Box>
                  <Box
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      flex: 1,
                    }}
                  >
                    {fullWeekData &&
                    fullWeekData[index] &&
                    fullWeekData[index].trainings!.length > 0 ? (
                      // <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      <CalendarItemList
                        data={fullWeekData[index].trainings}
                        onPress={() => handleItemPress(index)}
                      />
                    ) : (
                      // </ScrollView>
                      <Box
                        style={{
                          height: 44,
                          paddingRight: 4,
                          alignItems: 'center',
                          gap: 8,
                          flexShrink: 0,
                          borderRadius: 4,
                        }}
                      />
                    )}
                  </Box>
                  <Box
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      justifyContent: 'flex-end',
                      paddingRight: 10,
                    }}
                  >
                    <ButtonAtom
                      variant="icon"
                      style={{ padding: 4 }}
                      onPress={() => console.log(`Notification for ${day}`)}
                    >
                      <IconAtom
                        name={
                          fullWeekData && fullWeekData[index]?.notification
                            ? 'bell-notification-evolui'
                            : 'bell-notification-line-evolui'
                        }
                        size={24}
                        color="#67645E"
                      />
                    </ButtonAtom>

                    <ButtonAtom
                      variant="icon"
                      style={{ padding: 4, backgroundColor: '#FFFFFF', borderRadius: 16 }}
                      onPress={() => console.log(`Add action for ${day}`)}
                    >
                      <Icon name="add-line" size={24} color="#67645E" />
                    </ButtonAtom>
                  </Box>
                </Row>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </StandardView>
  )
}
