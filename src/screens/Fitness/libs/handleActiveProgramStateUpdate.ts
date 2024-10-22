import { deleteTrainingsNotPerformed, updateIsActiveProgram } from '@Evolui/api/firestore/fitness'
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'

export const handleActiveProgramStateUpdate = async ({
  program_uuid,
  appStore,
}: {
  program_uuid: string
  appStore: AppStore | null
}) => {
  const user_uuid = appStore?.user?.user_uuid

  if (!program_uuid || !user_uuid) {
    throw new Error('Program UUID or User UUID is missing')
  }

  try {
    const isDeleted = await handleDataDelete(user_uuid, program_uuid)

    if (isDeleted) {
      const response = await updateIsActiveProgram({
        user_uuid,
        program_uuid,
      })
      return response
    } else {
      throw new Error('Deletion of trainings was unsuccessful')
    }
  } catch (error) {
    console.error('Error in handleActiveProgramStateUpdate:', error)
    // Handle the error appropriately
    return false
  }
}

const handleDataDelete = async (user_uuid: string, program_uuid: string) => {
  try {
    const response = await deleteTrainingsNotPerformed({
      user_uuid,
      program_uuid,
    })
    return response
  } catch (error) {
    console.error('Error in handleDataDelete:', error)
    // Handle the error appropriately
    return false
  }
}
