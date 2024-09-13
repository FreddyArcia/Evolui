import { useState, useEffect } from 'react'
import { MarkedDates, DateObject } from '../type'
import { normalizeMarkedDates } from '../lib/index'
import { switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'

const useCalendarSelection = ({
  defaultMarkedDates = {},
  onCallBack,
  onDayPress,
}: {
  defaultMarkedDates: MarkedDates
  onCallBack?: (markedDates: MarkedDates, selectedDaysArray: DateObject[]) => void
  onDayPress?: (day: DateObject) => void
}) => {
  const { colorScheme } = useColorScheme()
  const [selectedDates, setSelectedDates] = useState<MarkedDates>({})

  useEffect(() => {
    setSelectedDates(normalizeMarkedDates(defaultMarkedDates, colorScheme))
  }, [defaultMarkedDates, colorScheme])

  useEffect(() => {
    if (onCallBack) {
      const selectedDaysArray: DateObject[] = Object.keys(selectedDates).map((dateString) => {
        const [year, month, day] = dateString.split('-').map(Number)
        return {
          dateString,
          day,
          month,
          year,
          timestamp: new Date(year, month - 1, day).getTime(),
        }
      })
      onCallBack(selectedDates, selectedDaysArray)
    }
  }, [selectedDates, onCallBack])

  const handleDayPress = (day: DateObject) => {
    const newSelectedDates = { ...selectedDates }

    if (newSelectedDates[day.dateString]) {
      delete newSelectedDates[day.dateString]
    } else {
      newSelectedDates[day.dateString] = {
        selected: true,
        selected_color: switchColor(colorScheme, 'btn_primary_bg'),
      }
    }

    setSelectedDates(newSelectedDates)

    if (onDayPress) {
      onDayPress(day)
    }
  }

  return { selectedDates, handleDayPress }
}

export default useCalendarSelection
