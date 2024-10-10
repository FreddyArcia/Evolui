import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'
import { ScheduleEntry } from '@Evolui/api/training/type'
import { MarkedDates } from '@Evolui/components/atoms/calendar/type'
import { Dispatch, MutableRefObject, SetStateAction } from 'react'

/* 
Handles saving the selected dates, using handleDataToJotai() as a helper function, to transform and construct the data to be compatible with the JOTAI structure

*/

interface HandleSaveProps {
  calendarData: FilteredTrainingDayData[] | null
}


export const handleSave = ({
  calendarData
}: HandleSaveProps) => {
    console.log('DATA: ', calendarData)   
}