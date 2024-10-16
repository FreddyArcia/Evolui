import { doc, getDocs, query, where, collection, updateDoc } from 'firebase/firestore'
import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { findBestRecords } from './findBestRecords'

const main = 'fitness'
const records = 'records'
const trainings = 'trainings'
const histories = 'histories'

export const updateGoalsRecords = async ({
  user_uuid,
  exercise_uuid,
}: {
  user_uuid: string
  exercise_uuid: string
}): Promise<boolean> => {
  try {
    const recordsRef = collection(firestore, `${main}/${user_uuid}/${records}`)
    const exerciseRef = doc(firestore, `${main}/${user_uuid}/${records}/${exercise_uuid}`)
    const trainingRef = collection(
      firestore,
      `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}`
    )

    const trainingsSnapshot = await getDocs(trainingRef)
    console.log('[trainingsSnapshot]', trainingsSnapshot.docs)

    if (trainingsSnapshot.empty) {
      console.log('[INFO] No se encontraron trainings para este ejercicio.')
      return false
    }

    let allSets: Array<{ id: number; hits: number; weight: number; date: Date }> = []

    // Recorrer cada training y obtener los sets del history asociado
    for (const trainingDoc of trainingsSnapshot.docs) {
      const trainingId = trainingDoc.id
      const historiesRef = collection(
        firestore,
        `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${trainingId}/${histories}`
      )

      const historiesSnapshot = await getDocs(historiesRef)
      historiesSnapshot.forEach((historyDoc) => {
        const historyData = historyDoc.data()
        if (historyData.sets && historyData.sets.length > 0) {
          const setsWithDate = historyData.sets.map((set: any) => ({
            ...set,
            date: historyData.date || new Date(),
          }))
          allSets = allSets.concat(setsWithDate)
          allSets = allSets.concat(historyData.sets)
        }
      })
    }

    // Analizar los mejores records
    const bestRecords = findBestRecords(allSets)
    console.log('[INFO] Mejores records encontrados:', bestRecords)

    // Actualizar la colección con los mejores records
    await updateDoc(exerciseRef, {
      goals_records: bestRecords,
    })

    console.log('[SUCCESS] Mejores records actualizados exitosamente.')
    return true
  } catch (error) {
    logErrorToFirestore('[analyzeAndUpdateGoalsRecordsFront]', error)
    console.error('[Error] [analyzeAndUpdateGoalsRecordsFront]', error)
    return false
  }
}
