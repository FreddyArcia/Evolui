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
  trainings_uuid: string[]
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
  currentMoment.shift()
  const resultString = currentMoment.join('-')

  const trainings_uuid = []

  let trainingNumber = 0;
  for (let i = 0; i < calendarData?.data.length; i++) {
    for (let j = 0; j < calendarData?.data[i].trainingDays.length; j++) {
      if (!calendarData.data[i].trainingDays[j].data) {
        continue
      }
      trainingNumber++
      const formattedIndex = String(trainingNumber).padStart(3, '0')
      trainings_uuid.push(`${base_uuid}-${resultString}-${formattedIndex}`)
    }
  }

console.log('trainings', trainings_uuid)

   await handleFirebaseSave({
    user_uuid: appStore?.user?.user_uuid!,
    program_uuid,
    trainings_uuid,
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
