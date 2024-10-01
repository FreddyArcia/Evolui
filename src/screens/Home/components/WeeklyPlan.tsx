import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { t } from 'i18next'
import { useAtom } from 'jotai'
import { Pressable } from 'react-native'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useEffect, useState } from 'react'
import CalendarStrip from 'react-native-calendar-strip'
import moment from 'moment'
import 'moment/locale/pt'

export const WeeklyPlan = () => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const { goToHomeViews } = useNavigateTo()

  const [selectedDate, setSelectedDate] = useState(moment())

  // Function to handle date selection
  const handleDateSelected = (date: moment.Moment) => {
    setSelectedDate(date)
  }
  const getStartingMonday = (date: moment.Moment) => {
    return moment(date).startOf('isoWeek') // Align to Monday
  }

  useEffect(() => {
    moment.locale('pt') // Set moment to use Portuguese locale
  }, [])

  return (
    <Pressable onPress={() => goToHomeViews({ subView: 'weeklyPlan' })}>
      <Box p={20} style={{ gap: 32 }}>
        <Text.H4Bold>
          {t('hello')} {appStore?.user?.person?.first_name} 👋
        </Text.H4Bold>
        <Box
          p={8}
          style={{ gap: 8, borderRadius: 16 }}
          backgroundColor={switchColor(colorScheme, 'body_primary_bg')}
          overflow="visible"
        >
          <Row justifyContent="space-between" alignItems="center">
            <Column>
              <Text.H4Bold>Plano Semanal</Text.H4Bold>
              <Text.Small
                style={{ marginTop: 4, color: switchColor(colorScheme, 'body_secondary_text') }}
              >
                {selectedDate.format('MMMM YYYY')}
              </Text.Small>
            </Column>
            <Column px={8}>
              <Icon name="calendar-line" size={24} />
            </Column>
          </Row>
          <CalendarStrip
            scrollable={true} // Enable scrolling
            scrollerPaging={true} // Scroll by full week
            startingDate={getStartingMonday(moment())} // Always start the week on Monday
            selectedDate={selectedDate}
            style={{ width: '100%' }}
            showMonth={false}
            iconLeft={null}
            iconRight={null}
            iconContainer={null}
            highlightDateContainerStyle={{
              backgroundColor: switchColor(colorScheme, 'btn_primary_bg'),
              borderRadius: 56,
              height: 98, // Adjusted height
              alignItems: 'center', // Center the content
            }}
            dayContainerStyle={{
              height: 98, // Ensure all date containers have the same height
              alignItems: 'center', // Center content in both highlighted and unhighlighted dates
              justifyContent: 'center',
            }}
          />
        </Box>
      </Box>
    </Pressable>
  )
}
