import { TrainingDayData } from "@Evolui/api/strapi/programs/type"
import { CollectionReference, DocumentData, getDocs, query, where } from "firebase/firestore"

export const getTrainingsDetails = async (
  trainingsCollectionRef: CollectionReference,
  trainingUuids: string[]
): Promise<TrainingDayData[]> => {
  if (trainingUuids.length === 0) {
    console.error('[getTrainingsDetails] No training UUIDs provided.')
    return []
  }

  try {
    // Firestore allows a maximum of 10 elements in an 'in' query
    const MAX_IN_CLAUSE = 10
    const trainingDetails: TrainingDayData[] = []

    // Split the trainingUuids into batches of 10
    for (let i = 0; i < trainingUuids.length; i += MAX_IN_CLAUSE) {
      const batchUuids = trainingUuids.slice(i, i + MAX_IN_CLAUSE)
      const trainingsQuery = query(
        trainingsCollectionRef,
        where('data.uuid', 'in', batchUuids)
      )

      const querySnapshot = await getDocs(trainingsQuery)

      querySnapshot.forEach((docSnap) => {
        const docData = docSnap.data()
        
        // Map Firestore document to TrainingDayData
        const trainingDay: TrainingDayData = {
          data: {
            name: docData.data?.name || "",
            training_uuid: docData.data?.uuid || "",
            image_url: docData.data?.image_url || null,
            date: docData.data?.date,
            notification: docData.data?.notification,
            is_done: docData.data?.is_done,
            uuid: docData.data?.uuid,
          }
        }

        // Handle cases where 'data' might be null or incomplete
        if (trainingDay?.data?.name && trainingDay.data.training_uuid) {
          trainingDetails.push(trainingDay)
        } else {
          console.warn(`[getTrainingsDetails] Incomplete data for document ID: ${docSnap.id}`)
        }
      })
    }

    return trainingDetails
  } catch (error) {
    console.error('[Error] [getTrainingsDetails]', error)
    throw error
  }
}