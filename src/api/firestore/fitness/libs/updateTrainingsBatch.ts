import { doc, DocumentReference } from 'firebase/firestore'
import { ProgramTrainingData } from '../type'
import { prepareUpdateFields } from './prepareUpdateFields'
import { firestore } from '@Evolui/firebase/config'

export const updateTrainingsBatch = (
  trainingsSnapshot: any,
  data: ProgramTrainingData[],
  batch: any,
  notifications_paths?: string[],
): void => {
  trainingsSnapshot.docs.forEach((docSnapshot: any, index: number) => {
    const trainingData = docSnapshot.data();
    const trainingUuid = trainingData.data.uuid;

    if (!trainingUuid) {
      console.warn(
        `[updateTrainingsBatch] Training document ${docSnapshot.id} is missing 'uuid'. Skipping update for this document.`
      );
      return;
    }

    // Find the corresponding data to update based on uuid
    const updatedTraining = data.find((training) => training.data.uuid === trainingUuid);

    if (!updatedTraining) {
      console.warn(
        `[updateTrainingsBatch] No update data provided for training_uuid: ${trainingUuid}. Skipping update for this document.`
      );
      return;
    }

    // Prepare update fields
    const updateFields = prepareUpdateFields(updatedTraining);

    // Handle notification_ref based on notification_paths
    if (notifications_paths) {
      const notificationPath = notifications_paths[index];

      if (notificationPath) {
        // If notification_path is provided, set or update the notification_ref
        try {
          const notificationRef = docPathToDocRef(notificationPath);
          updateFields.notification_ref = notificationRef;
        } catch (error) {
          console.error(
            `[updateTrainingsBatch] Invalid notification_path for training_uuid ${trainingUuid}: ${notificationPath}`
          );
          // Optionally, decide whether to skip updating notification_ref or handle differently
          return;
        }
      } else {
        // If no notification_path is provided for this training, remove the notification_ref if it exists
        if (trainingData.notification_ref) {
          updateFields.notification_ref = null;
        }
      }
    } else {
      // If notification_paths is not provided, remove the notification_ref from all trainings
      if (trainingData.notification_ref) {
        updateFields.notification_ref = null;
      }
    }

    if (Object.keys(updateFields).length === 0) {
      console.warn(
        `[updateTrainingsBatch] No valid fields to update for training_uuid: ${trainingUuid}. Skipping update for this document.`
      );
      return;
    }

    // Reference to the document
    const docRef: DocumentReference = docSnapshot.ref as DocumentReference;

    // Queue the update in the batch
    batch.update(docRef, updateFields);
  });
}

export const docPathToDocRef = (path: string): DocumentReference => {
  return doc(firestore, path)
}
