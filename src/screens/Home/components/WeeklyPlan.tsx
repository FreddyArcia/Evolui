import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Text, switchColor } from '@Evolui/design-system'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { t } from 'i18next'
import { useAtom } from 'jotai'
import { Pressable } from 'react-native'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useEffect, useState } from 'react'
import moment from 'moment'
import 'moment/locale/pt'
import { ButtonAtom } from '@Evolui/components/atoms'
import CalendarStrip from '@Evolui/components/atoms/calendarWeek/src/CalendarStrip'

export const WeeklyPlan = () => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const { goToHomeViews } = useNavigateTo()

  const [selectedDate, setSelectedDate] = useState(moment())
  const [visibleWeekStart, setVisibleWeekStart] = useState(moment().isoWeekday(1))

  const getStartingMonday = (date: moment.Moment) => {
    return moment(date).isoWeekday(1)
  }

  const handleDateSelected = (date: moment.Moment) => {
    console.log('Date selected:', date.format('YYYY-MM-DD'))
  }

  const handleWeekChanged = (newDate: moment.Moment) => {
    const newMonday = getStartingMonday(newDate)
    setVisibleWeekStart(newMonday)
  }

  useEffect(() => {
    moment.locale('pt') // Set moment to use Portuguese locale
  }, [])

  const date = { firstDay: visibleWeekStart.format('YYYY-MM-DD') }

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1)
  }

  return (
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
              {capitalizeFirstLetter(visibleWeekStart.format('MMMM YYYY'))}
            </Text.Small>
          </Column>
          <Column px={8}>
            <ButtonAtom
              variant="icon"
              onPress={() =>
                goToHomeViews({ subView: 'weeklyPlan', params: { data: JSON.stringify(date) } })
              }
            >
              <Icon name="calendar-line" size={24} />
            </ButtonAtom>
          </Column>
        </Row>
        {/* <CalendarStrip
          scrollable={true}
          //scrollerPaging={true}
          startingDate={getStartingMonday(moment())}
          selectedDate={selectedDate}
          style={{  }}
          showMonth={false}
          //onWeekChanged={handleWeekChanged}
          onDateSelected={handleDateSelected}
          scrollToOnSetSelectedDate={false}
          iconLeft={null}
          iconRight={null}
          upperCaseDays={false}
        /> */}
        {/* <Row justifyContent="space-between" alignItems="center">
          <Column>
            <Text.H4Bold>Plano Semanal</Text.H4Bold>
            <Text.Small
              style={{ marginTop: 4, color: switchColor(colorScheme, 'body_secondary_text') }}
            >
              Janeiro 20025
            </Text.Small>
          </Column>
          <Column px={8}>
            <ButtonAtom
              variant="icon"
              onPress={() =>
                goToHomeViews({ subView: 'weeklyPlan', params: { data: JSON.stringify(data) } })
              }
            >
              <Icon name="calendar-line" size={24} />
            </ButtonAtom>
          </Column>
        </Row> */}
        <Row justifyContent="space-between">
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: switchColor(colorScheme, 'btn_primary_bg'),
            }}
          >
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'btn_primary_text') }}>
              Seg
            </Text.SmallBold>
            <Icon
              color={switchColor(colorScheme, 'btn_primary_text')}
              name="check-line"
              size={12}
            />
            <Text.SmallBold style={{ color: switchColor(colorScheme, 'btn_primary_text') }}>
              07
            </Text.SmallBold>
          </Column>
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: 'transparent',
            }}
          >
            <Text.SmallBold>Ter</Text.SmallBold>
            <Icon name="checkbox-blank-circle-fill" size={6} />
            <Text.SmallBold>08</Text.SmallBold>
          </Column>
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: 'transparent',
            }}
          >
            <Text.SmallBold>Qua</Text.SmallBold>
            <Text.SmallBold>09</Text.SmallBold>
          </Column>
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: 'transparent',
            }}
          >
            <Text.SmallBold>Qui</Text.SmallBold>
            <Icon name="checkbox-blank-circle-fill" size={6} />
            <Text.SmallBold>10</Text.SmallBold>
          </Column>
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: 'transparent',
            }}
          >
            <Text.SmallBold>Sex</Text.SmallBold>
            <Text.SmallBold>11</Text.SmallBold>
          </Column>
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: 'transparent',
            }}
          >
            <Text.SmallBold>Sáb</Text.SmallBold>
            <Icon name="check-line" size={12} />
            <Text.SmallBold>12</Text.SmallBold>
          </Column>
          <Column
            alignItems="center"
            justifyContent="space-between"
            style={{
              height: 98,
              borderRadius: 56,
              paddingHorizontal: 6,
              gap: 4,
              flex: 1,
              paddingVertical: 16,
              backgroundColor: 'transparent',
            }}
          >
            <Text.SmallBold>Dom</Text.SmallBold>
            <Text.SmallBold>13</Text.SmallBold>
          </Column>
        </Row>
      </Box>
    </Box>
  )
}

/* 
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
            }} */
