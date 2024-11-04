import { CalendarUtils, LocaleConfig } from '../components/react-native-calendars-rcl'
import { MarkedDates } from '../type'
import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'
import { Theme } from '../components/react-native-calendars-rcl/types'

const INITIAL_DATE = '2022-07-06'

LocaleConfig.locales['pt'] = {
  monthNames: [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ],
  monthNamesShort: [
    'Jan',
    'Fev',
    'Mar',
    'Abr',
    'Mai',
    'Jun',
    'Jul',
    'Ago',
    'Set',
    'Out',
    'Nov',
    'Dez',
  ],
  dayNames: [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
  ],
  dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  //   today: 'Hoje',
}

export const normalizeMarkedDates = (
  defaultMarkedDates: MarkedDates,
  colorScheme: ColorSchemeName
): MarkedDates => {
  const normalizedDates: MarkedDates = {}
  for (const date in defaultMarkedDates) {
    normalizedDates[date] = {
      selected: true,
      selected_color: switchColor(colorScheme, 'btn_primary_bg'),
      ...defaultMarkedDates[date],
    }
  }
  return normalizedDates
}

export const getDate = (count: number) => {
  const date = new Date()
  const newDate = date.setDate(date.getDate() + count)
  return CalendarUtils.getCalendarDateString(newDate)
}

export const calendarTheme = (colorScheme: ColorSchemeName): Theme => ({
  calendarBackground: switchColor(colorScheme, 'body_primary_bg'),
  textSectionTitleColor: switchColor(colorScheme, 'body_primary_text'),
  textSectionTitleDisabledColor: switchColor(colorScheme, 'body_primary_text'),
  dayTextColor: switchColor(colorScheme, 'body_primary_text'),

  todayTextColor: switchColor(colorScheme, 'body_primary_text'),
  todayBackgroundColor: switchColor(colorScheme, 'body_secondary_bg'),

  dotColor: switchColor(colorScheme, 'body_secondary_text'),
  selectedDotColor: switchColor(colorScheme, 'body_contrast_text'),

  selectedDayTextColor: switchColor(colorScheme, 'body_contrast_text'),
  monthTextColor: switchColor(colorScheme, 'body_primary_text'),
  indicatorColor: switchColor(colorScheme, 'body_primary_text'),
  selectedDayBackgroundColor: switchColor(colorScheme, 'body_contrast_text'),
  textDisabledColor: switchColor(colorScheme, 'body_secondary_text'),
  contentStyle: {
    backgroundColor: '#ff0000',
  },
  stylesheet: {
    calendar: {
      header: {
        color: 'red',
        week: {
          marginTop: 0,
          marginHorizontal: 0,
          flexDirection: 'row',
          justifyContent: 'space-between',
        },
      },
    },
  },
})
export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    calendarBox: {
      gap: 4,
      borderRadius: 12,
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      padding: 16,
    },
    calendar: {
      padding: 0,
      margin: 0,
    },
    header: {
      backgroundColor: 'lightgrey',
    },
    section: {
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      color: 'grey',
      textTransform: 'capitalize',
    },
  })
