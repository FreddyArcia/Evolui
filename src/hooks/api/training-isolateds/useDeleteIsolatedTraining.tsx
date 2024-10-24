import { deleteIsolatedTraining } from '@Evolui/api/firestore/fitness'

export const useDeleteIsolatedTraining = () => {
  const handleDeleteIsolatedTraining = async (user_uuid: string, training_uuid: string) => {
    try {
      const response = await deleteIsolatedTraining(user_uuid, training_uuid)
      return response
    } catch (error) {
      console.error('Error in handleDeleteIsolatedTraining:', error)
      return false
    }
  }

  return { handleDeleteIsolatedTraining }
}
