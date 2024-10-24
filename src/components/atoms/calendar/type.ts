import { CalendarProps } from './components/react-native-calendars-rcl'

export interface DateObject {
  dateString: string
  day: number
  month: number
  year: number
  timestamp: number
}

export interface MonthObject {
  dateString: string
  day: number
  month: number
  year: number
  timestamp: number
}
export interface MarkedDates {
  [key: string]: { selected?: boolean; selected_color?: string; is_done?: boolean, custom_color?: string }
}
export interface CalendarAtomProps extends Partial<CalendarProps> {
  initialDate?: string
  minDate?: string
  maxDate?: string
  onDayPress?: (day: DateObject) => void
  onDayLongPress?: (day: DateObject) => void
  onMonthChange?: (month: MonthObject) => void
  defaultMarkedDates?: MarkedDates
  onCallBack?: (markedDates: MarkedDates, selectedDaysArray: DateObject[]) => void
  persistentData?: boolean
  isolatedTrainings?: boolean
}
