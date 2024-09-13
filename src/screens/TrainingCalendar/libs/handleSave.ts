import { ScheduleEntry } from '@Evolui/api/training/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { Dispatch, MutableRefObject, SetStateAction } from 'react'

interface HandleSaveProps {
  setCalendarData: (args_0: SetStateAction<ScheduleEntry[] | null>) => void
  setScheduleButtonDisabled: (value: SetStateAction<boolean>) => void
  selectedDates: MarkedDates | null
  previousSelectedDatesRef: MutableRefObject<MarkedDates | null>
  setSelectedDates: Dispatch<SetStateAction<MarkedDates | null>>
  notificationAlert: string | null
}

export const handleSave = ({
  setCalendarData,
  setScheduleButtonDisabled,
  selectedDates,
  previousSelectedDatesRef,
  setSelectedDates,
  notificationAlert,
}: HandleSaveProps) => {
 
  if (!previousSelectedDatesRef.current || Object.keys(previousSelectedDatesRef.current).length === 0) {
    setCalendarData([])
    return
  } else {
    const dates = handleDataToJotai(selectedDates!, notificationAlert!)
    console.log('Saving dates: ' + JSON.stringify(dates, null, 2))
    setCalendarData(dates)
  }

  setScheduleButtonDisabled(false) 
  setSelectedDates(null)
}

const handleDataToJotai = (data: MarkedDates, notificationAlert: string): ScheduleEntry[] => {
  if (!data || Object.keys(data).length === 0) {
    console.log('ENTREI')
    return []
  }

  const dates = Object.keys(data)
  let idNumber = 1

  const jotaiData: ScheduleEntry[] = dates.map((entry) => {
    return {
      id: idNumber++,
      date: entry,
      notification: notificationAlert,
    }
  })

  return jotaiData
}
