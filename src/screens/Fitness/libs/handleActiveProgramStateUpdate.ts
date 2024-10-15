import { updateIsActiveProgram } from '@Evolui/api/firestore/fitness'
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'

export const handleActiveProgramStateUpdate = async ({ program_uuid, appStore }: {program_uuid:string, appStore: AppStore | null}) => {
  if (program_uuid && appStore?.user?.user_uuid) {
    try {
      const response = await updateIsActiveProgram({
        user_uuid: appStore?.user?.user_uuid,
        program_uuid: program_uuid,
      })
      return response
    } catch (error) {
      console.error('Error in handleFirebaseSave:', error)
      // Handle the error appropriately
      return false
    }
  }
}
