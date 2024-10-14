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

export interface HandleFirebaseSaveProps {
  user_uuid: string
  program_uuid: string
  history_uuid: string
  weeks_uuid: string[]
  customTraining_uuid: string[]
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
  const customTraining_uuid = []

  for (let i = 0; i < calendarData?.data.length; i++) {
    const formattedWeekIndex = String(i + 1).padStart(3, '0')
    weeks_uuid.push(`${base_uuid}-week-${formattedWeekIndex}`)
    for (let j = 0; j < calendarData?.data[i].trainingDays.length; j++) {
      if (!calendarData.data[i].trainingDays[j].data) {
        continue
      }
      const formattedIndex = String(j + 1).padStart(3, '0')
      customTraining_uuid.push(`${base_uuid}-training-${formattedWeekIndex}-${formattedIndex}`)
    }
  }

  await handleFirebaseSave({
    user_uuid: appStore?.user?.user_uuid!,
    program_uuid,
    history_uuid,
    weeks_uuid,
    customTraining_uuid,
    data: calendarData.data,
    number_of_weeks: calendarData.numberOfWeeks,
    level: calendarData.level,
  })
}

const handleFirebaseSave = async (props: HandleFirebaseSaveProps) => {
  try {
    const response = await addProgramActive({
      ...props,
    })
    return response
  } catch (error) {
    console.error('Error in handleFirebaseSave:', error)
    // Handle the error appropriately
    return false
  }
}
