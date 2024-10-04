import { useState, useEffect } from 'react'
import { MarkedDates, DateObject } from '../type'
import { normalizeMarkedDates } from '../lib/index'
import { switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'

interface NewSelectedDates {
  [x: string]: {
      selected?: boolean;
      selected_color?: string;
  };
}

const useCalendarSelection = ({
  defaultMarkedDates = {},
  onCallBack,
  onDayPress,
  persistentData
}: {
  defaultMarkedDates: MarkedDates
  persistentData?: boolean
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

  const handlePersistentData = (newSelectedDates: NewSelectedDates) =>{
    if(persistentData){
      return defaultMarkedDates
    }
    return newSelectedDates
  }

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

    setSelectedDates(handlePersistentData(newSelectedDates))

    if (onDayPress) {
      onDayPress(day)
    }
  }

  return { selectedDates, handleDayPress }
}

export default useCalendarSelection
