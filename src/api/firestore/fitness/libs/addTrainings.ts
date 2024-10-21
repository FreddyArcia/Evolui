import { CollectionReference, doc, Timestamp, WriteBatch } from 'firebase/firestore'
import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'

const addTrainings = (
  trainingsCollectionRef: CollectionReference,
  trainings_uuid: string[],
  data: FilteredTrainingDayData[],
  batch: WriteBatch
): void => {
  
  // Iterate through the arrays using a for loop
  let trainingUuidIndex = 0

  // Loop over each week in the data array
  for (let i = 0; i < data.length; i++) {
    const weekData = data[i]

    // Now, iterate over each training day in the week
    for (let j = 0; j < weekData.trainingDays.length; j++) {
      const trainingDay = weekData.trainingDays[j]

      if (!trainingDay.data) {
        continue
      }

      // Ensure that there's a corresponding uuid
      if (trainingUuidIndex >= trainings_uuid.length) {
        throw new Error(
          `Insufficient uuid provided for training day ${j + 1} in week ${i + 1}`
        )
      }

      const trainingDayUuid = trainings_uuid[trainingUuidIndex]
      trainingUuidIndex += 1

      // Validate each training_uuid and its corresponding data
      if (!trainingDayUuid) {
        console.error(`[addTrainingsToBatch] Missing training_uuid at index ${i}`)
        throw new Error(`Missing training_uuid at index ${i}`)
      }

      if (!trainingDay) {
        console.error(
          `[addTrainingsToBatch] Missing data for training_uuid ${trainingDayUuid} at index ${i}`
        )
        throw new Error(`Missing data for training_uuid ${trainingDayUuid} at index ${i}`)
      }

      const trainingDocRef = doc(trainingsCollectionRef, trainingDayUuid)
      const trainingData = {
        ...trainingDay,
        data: {
          ...trainingDay.data,
          uuid: trainingDayUuid, // Assign the UUID here
        }, // Assign the specific data for this training
        created_at: Timestamp.now(),
      }
      // Add the training data to the batch
      batch.set(trainingDocRef, trainingData)
    }
  }
}

export default addTrainings
