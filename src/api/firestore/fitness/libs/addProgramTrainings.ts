import { CollectionReference, doc, Timestamp, WriteBatch } from 'firebase/firestore'
import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'
import { firestore } from '@Evolui/firebase/config'

const addProgramTrainings = (
  trainingsCollectionRef: CollectionReference,
  trainings_uuid: string[],
  data: FilteredTrainingDayData[],
  notification_paths: (string | null)[],
  batch: WriteBatch
): void => {
  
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
      const notificationPath = notification_paths[trainingUuidIndex]
      trainingUuidIndex += 1

      // Validate each training_uuid and its corresponding data
      if (!trainingDayUuid) {
        console.error(`[addTrainingsToBatch] Missing training_uuid at index ${trainingUuidIndex}`)
        throw new Error(`Missing training_uuid at index ${trainingUuidIndex}`)
      }

      const trainingDocRef = doc(trainingsCollectionRef, trainingDayUuid)
      const trainingData: any = {
        ...trainingDay,
        data: {
          ...trainingDay.data,
          uuid: trainingDayUuid,
        },
        created_at: Timestamp.now(),
      }

      // If notificationPath exists, add it as a reference
      if (notificationPath) {
        trainingData.notification_ref = doc(firestore, notificationPath)
      }

      // Add the training data to the batch
      batch.set(trainingDocRef, trainingData)
    }
  }
}

export default addProgramTrainings