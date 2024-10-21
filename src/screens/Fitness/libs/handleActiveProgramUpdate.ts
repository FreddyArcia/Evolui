import { updateActiveProgram } from '@Evolui/api/firestore/fitness'
import { ProgramTrainingData, WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'
import { MutableRefObject } from 'react'

export const handleActiveProgramUpdate = async ({
  calendarData,
  program_uuid,
  appStore,
}: {
  calendarData: ProgramTrainingData[] | null
  program_uuid: string
  appStore: AppStore | null
}) => {
  if (calendarData && program_uuid && appStore?.user?.user_uuid) {
    try {

       const response = await updateActiveProgram({
        user_uuid: appStore?.user?.user_uuid,
        program_uuid: program_uuid,
        data: calendarData,
      })
      return response 
    } catch (error) {
      console.error('Error in handleFirebaseSave:', error)
      // Handle the error appropriately
      return false
    }
  }
}
