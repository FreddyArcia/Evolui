import { CollectionReference, doc, Timestamp, WriteBatch } from "firebase/firestore"
import { FilteredTrainingDayData } from "@Evolui/api/strapi/programs/type"

const addTrainings = (
    trainingsCollectionRef: CollectionReference,
    trainings_uuid: string[],
    data: FilteredTrainingDayData[],
    batch: WriteBatch
  ): void => {
    // Validate that both arrays have the same length
/*     if (trainings_uuid.length !== data.length) {
      throw new Error(
        `Mismatch between trainings_uuid length (${trainings_uuid.length}) and data length (${data.length})`
      )
    }
 */  
    // Iterate through the arrays using a for loop
    for (let i = 0; i < trainings_uuid.length; i++) {
      const training_uuid = trainings_uuid[i]
      const trainingDataEntry = data[i]
  
      // Validate each training_uuid and its corresponding data
      if (!training_uuid) {
        console.error(`[addTrainingsToBatch] Missing training_uuid at index ${i}`)
        throw new Error(`Missing training_uuid at index ${i}`)
      }
  
      if (!trainingDataEntry) {
        console.error(
          `[addTrainingsToBatch] Missing data for training_uuid ${training_uuid} at index ${i}`
        )
        throw new Error(`Missing data for training_uuid ${training_uuid} at index ${i}`)
      }
  
      const trainingDocRef = doc(trainingsCollectionRef, training_uuid)
      const trainingData = {
        training_uuid: training_uuid,
        data: trainingDataEntry, // Assign the specific data for this training
        created_at: Timestamp.now(),
      }
  
      // Add the training data to the batch
      batch.set(trainingDocRef, trainingData)
    }
  }

  export default addTrainings