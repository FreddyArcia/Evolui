import { addProgramActive } from '@Evolui/api/firestore/fitness'
import {
  FilteredTrainingDayData,
  StoredDataCalendarFitness,
} from '@Evolui/api/strapi/programs/type'
import { AppStore } from '@Evolui/store'
import moment from 'moment'

/* 
Handles saving the selected dates, using handleDataToJotai() as a helper function, to transform and construct the data to be compatible with the JOTAI structure

*/

interface HandleSaveProps {
  calendarData: StoredDataCalendarFitness | null
  program_uuid: string
  appStore: AppStore | null
}

interface HandleFirebaseSaveProps {
  user_uuid: string
  program_uuid: string
  history_uuid: string
  weeks_uuid: string[]
  number_of_weeks: number
  level: number
  data: FilteredTrainingDayData[]
}

export const handleSave = async ({ calendarData, program_uuid, appStore }: HandleSaveProps) => {
  if (!calendarData) {
    console.log('no data')
    return
  }
  const base_uuid = program_uuid.split('-')[0]

  const currentMoment = moment().toString().split(/[ :]+/)
  currentMoment.pop()
  const resultString = currentMoment.join('-')
  const history_uuid = `${base_uuid}-${resultString}`

  const weeks_uuid = []

  for (let i = 0; i < calendarData?.data.length; i++) {
    const formattedIndex = String(i + 1).padStart(3, '0')
    weeks_uuid.push(`${base_uuid}-week-${formattedIndex}`)
  }

  await handleFirebaseSave({
    user_uuid: appStore?.user?.user_uuid!,
    program_uuid: program_uuid,
    history_uuid: history_uuid,
    weeks_uuid: weeks_uuid,
    data: calendarData.data,
    number_of_weeks: calendarData.numberOfWeeks,
    level: calendarData.level,
  })
}

const handleFirebaseSave = async ({
  user_uuid,
  program_uuid,
  history_uuid,
  weeks_uuid,
  number_of_weeks,
  level,
  data,
}: HandleFirebaseSaveProps) => {
  try {
    const response = await addProgramActive({
      user_uuid: user_uuid,
      program_uuid: program_uuid,
      history_uuid: history_uuid,
      weeks_uuid: weeks_uuid,
      data: data,
      number_of_weeks: number_of_weeks,
      level: level,
    })
    return response
  } catch (error) {
    console.error('Error in handleFirebaseSave:', error)
    // Handle the error appropriately
    return false
  }
}
