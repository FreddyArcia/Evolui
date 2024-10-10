import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'

/* 
Handles saving the selected dates, using handleDataToJotai() as a helper function, to transform and construct the data to be compatible with the JOTAI structure

*/

interface HandleSaveProps {
  calendarData: FilteredTrainingDayData[] | null
  program_uuid: string
}

"14c3ff54-af1d-4594-ac5d-660d9f651ab7"

"14c3ff54-2024-10-10-17-37" // history_uuid parte programa + data + hora
"14c3ff54-week-${week.id}" // week_uuid


export const handleSave = ({
  calendarData,
  program_uuid
}: HandleSaveProps) => {
    console.log('DATA: ', calendarData)   
}