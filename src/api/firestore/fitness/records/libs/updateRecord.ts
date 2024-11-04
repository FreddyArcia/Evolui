import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'

const main = 'fitness'
const records = 'records'
const trainings = 'trainings'
const histories = 'histories'

export const updateRecordHistory = async ({
  user_uuid,
  exercise_uuid,
  training_uuid,
  history_uuid,
  data,
}: {
  user_uuid: string
  exercise_uuid: string
  training_uuid: string
  history_uuid: string
  data: any
}): Promise<boolean> => {
  const historyPath = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}/${histories}/${history_uuid}`
  console.log('[PREV] [updateRecordHistory]:', {
    historyPath,
    user_uuid,
    exercise_uuid,
    training_uuid,
    history_uuid,
    data,
  })

  try {
    // Referencia al documento que queremos actualizar
    const historyRef = doc(firestore, historyPath)

    // Verificar si el documento existe antes de actualizar
    const historySnap = await getDoc(historyRef)
    if (!historySnap.exists()) {
      throw new Error('El documento no existe en Firestore.')
    }

    // Actualizamos los campos del history
    await updateDoc(historyRef, data)

    return true
  } catch (error) {
    logErrorToFirestore('[updateRecordHistory]', error)
    console.error('[Error] [updateRecordHistory]', error)
    return false
  }
}
