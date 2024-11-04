import { ScheduleEntry } from '@Evolui/api/training/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { Dispatch, MutableRefObject, SetStateAction } from 'react'

/* 
Handles saving the selected dates, using handleDataToJotai() as a helper function, to transform and construct the data to be compatible with the JOTAI structure

*/

interface HandleSaveProps {
  setCalendarData: (args_0: SetStateAction<ScheduleEntry[] | null>) => void
  setScheduleButtonDisabled: (value: SetStateAction<boolean>) => void
  selectedDates: MarkedDates | undefined
  previousSelectedDatesRef: MutableRefObject<MarkedDates | undefined>
  setSelectedDates: Dispatch<SetStateAction<MarkedDates | undefined>>
  notificationHourAlert: string | null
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

export const handleSave = ({
  setCalendarData,
  setScheduleButtonDisabled,
  selectedDates,
  previousSelectedDatesRef,
  setSelectedDates,
  notificationHourAlert,
}: HandleSaveProps) => {
 
  if (!previousSelectedDatesRef.current || Object.keys(previousSelectedDatesRef.current).length === 0) {
    setCalendarData([])
    return
  } else {
    const dates = handleDataToJotai(selectedDates!, notificationHourAlert!)
    console.log('Saving dates: ' + JSON.stringify(dates, null, 2))
    setCalendarData(dates)
  }

  setScheduleButtonDisabled(false) 
  setSelectedDates(undefined)
}