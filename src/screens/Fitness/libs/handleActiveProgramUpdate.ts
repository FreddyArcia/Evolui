import { updateActiveProgram } from '@Evolui/api/firestore/fitness'
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'
import { MutableRefObject } from 'react'

export const handleActiveProgramUpdate = async ({
  calendarData,
  program_uuid,
  appStore,
}: {
  calendarData: MutableRefObject<WeekTrainingData[] | null>
  program_uuid: string
  appStore: AppStore | null
}) => {
  if (calendarData.current && program_uuid && appStore?.user?.user_uuid) {
    try {
      const data = calendarData.current

       const response = await updateActiveProgram({
        user_uuid: appStore?.user?.user_uuid,
        program_uuid: program_uuid,
        data: data,
      })
      return response 
    } catch (error) {
      console.error('Error in handleFirebaseSave:', error)
      // Handle the error appropriately
      return false
    }
  }
}
