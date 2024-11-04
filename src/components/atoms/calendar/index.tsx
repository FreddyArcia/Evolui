import { useColorScheme } from '@Evolui/contexts'
import { Box, Icon, shadows, switchColor } from '@Evolui/design-system'
import { Calendar, LocaleConfig } from './components/react-native-calendars-rcl'
import { CalendarAtomProps, DateObject, MonthObject } from './type'
import useCalendarSelection from './hooks/useCalendarSelection'
import { Fragment } from 'react'
import { calendarTheme, styles } from './lib'
LocaleConfig.defaultLocale = 'pt'

export const CalendarAtom: React.FC<CalendarAtomProps> = ({
  initialDate,
  minDate,
  maxDate,
  markedDates,
  onDayPress,
  onDayLongPress,
  onMonthChange,
  defaultMarkedDates = {},
  onCallBack,
  persistentData,
  disablePastDates,
  isolatedTrainings,
  ...calendarProps
}) => {
  const { colorScheme } = useColorScheme()
  const { selectedDates, handleDayPress } = useCalendarSelection({
    defaultMarkedDates,
    onCallBack,
    onDayPress,
    persistentData,
  })

  return (
    <Fragment>
      <Box width={'100%'} style={styles(colorScheme).calendarBox} {...shadows['8']}>
        <Calendar
          isolatedTrainings={isolatedTrainings}
          disablePastDates={disablePastDates}
          renderArrow={(direction) => {
            const iconName = direction === 'right' ? 'arrow-right-s-line' : 'arrow-left-s-line'
            return (
              <Box>
                <Icon
                  name={iconName}
                  size={24}
                  color={switchColor(colorScheme, 'btn_primary_bg')}
                />
              </Box>
            )
          }}
          onDayPress={handleDayPress}
          onDayLongPress={(day: DateObject) => {
            if (onDayLongPress) {
              onDayLongPress(day)
            }
          }}
          onMonthChange={(month: MonthObject) => {
            if (onMonthChange) {
              onMonthChange(month)
            }
          }}
          enableSwipeMonths
          monthFormat={'MMMM yyyy'}
          initialDate={initialDate}
          minDate={minDate}
          maxDate={maxDate}
          hideArrows={false}
          hideExtraDays={false}
          onPressArrowLeft={(subtractMonth) => subtractMonth()}
          onPressArrowRight={(addMonth) => addMonth()}
          markedDates={persistentData ? defaultMarkedDates : selectedDates}
          style={styles(colorScheme).calendar}
          theme={calendarTheme(colorScheme)}
          {...calendarProps}
        />
      </Box>
    </Fragment>
  )
}
