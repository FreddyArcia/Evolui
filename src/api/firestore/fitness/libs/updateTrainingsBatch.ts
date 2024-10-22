import { DocumentReference } from "firebase/firestore"
import { ProgramTrainingData } from "../type"
import { prepareUpdateFields } from "./prepareUpdateFields"

export const updateTrainingsBatch = (
    trainingsSnapshot: any,
    data: ProgramTrainingData[],
    batch: any
  ): void => {
    trainingsSnapshot.docs.forEach((doc: any) => {
      const trainingData = doc.data()
      const trainingUuid = trainingData.data.uuid
  
      if (!trainingUuid) {
        console.warn(
          `[updateTrainingsBatch] Training document ${doc.id} is missing 'uuid'. Skipping update for this document.`
        )
        return
      }
  
      // Find the corresponding data to update based on uuid
      const updatedTraining = data.find((training) => training.data.uuid === trainingUuid)
  
      if (!updatedTraining) {
        console.warn(
          `[updateTrainingsBatch] No update data provided for training_uuid: ${trainingUuid}. Skipping update for this document.`
        )
        return
      }
  
      // Prepare update fields
      const updateFields = prepareUpdateFields(updatedTraining)
  
      if (Object.keys(updateFields).length === 0) {
        console.warn(
          `[updateTrainingsBatch] No valid fields to update for training_uuid: ${trainingUuid}. Skipping update for this document.`
        )
        return
      }
  
      // Reference to the document
      const docRef = doc.ref as DocumentReference
  
      // Queue the update in the batch
      batch.update(docRef, updateFields)
    })
  }