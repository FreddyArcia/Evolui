import { addIsolatedTrainingsSchedule } from "@Evolui/api/firestore/fitness"
import { TrainingDayData } from "@Evolui/api/strapi/programs/type"

export const useAddIsolatedTrainingsSchedule = () => {

    const handleAddIsolatedTrainingsSchedule = async (user_uuid: string, trainings_uuid: string[], data: TrainingDayData[],notification_paths?: (string | null)[]) => {
      try {
        const response = await addIsolatedTrainingsSchedule(user_uuid, trainings_uuid, data, notification_paths)
        return response
      } catch (error) {
        console.error('Error in handleDeleteIsolatedTraining:', error)
        return false
      }
    }

  
    return { handleAddIsolatedTrainingsSchedule }
  }
