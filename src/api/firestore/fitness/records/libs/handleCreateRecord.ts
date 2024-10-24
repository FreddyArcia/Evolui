import { logErrorToFirestore } from '@Evolui/utils/logError'
import { addHistory, addRecord, addTraining } from '..'

export interface CreateRecordProps {
  user_uuid: string
  exercise_uuid: string
  training_uuid: string
  history_uuid: string
  program_uuid?: string | null
  date: Date
  sets: Array<{ id: number; hits: number; weight: number }>
}

export const handleCreateRecord = async ({
  user_uuid,
  exercise_uuid,
  training_uuid,
  program_uuid = null,
  history_uuid,
  date,
  sets,
}: CreateRecordProps): Promise<boolean> => {
  try {
    if(!training_uuid) return false
    // Crear el record
    const recordCreated = await addRecord({ exercise_uuid, user_uuid })
    if (!recordCreated) throw new Error('Failed to create record')

    // Crear el training
    const trainingCreated = await addTraining({
      exercise_uuid,
      program_uuid,
      training_uuid,
      user_uuid,
    })
    if (!trainingCreated) throw new Error('Failed to create training')

    // Crear el history con los sets
    const historyCreated = await addHistory({
      exercise_uuid,
      training_uuid,
      history_uuid,
      user_uuid,
      sets,
      date,
    })
    if (!historyCreated) throw new Error('Failed to create history')

    // delay(async () => await updateGoalsRecords({ user_uuid, exercise_uuid }), 1000)

    return true
  } catch (error) {
    logErrorToFirestore('[handleCreateRecord]', error)
    console.error('[Error] [handleCreateRecord]', error)

    return false
  }
}
