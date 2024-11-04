import { DocumentData, DocumentReference, getDoc, QuerySnapshot } from 'firebase/firestore'
import { ProgramTrainingData } from '../type'
import { NotificationData } from '@Evolui/screens/Fitness/type'

export const mapTrainings = async (
  trainingsSnapshot: QuerySnapshot<DocumentData>
): Promise<ProgramTrainingData[]> => {
  // Use Promise.all to handle asynchronous operations for each training document
  const programTrainings: ProgramTrainingData[] = await Promise.all(
    trainingsSnapshot.docs.map(async (doc) => {
      const data = doc.data()

      // Initialize the ProgramTrainingData object
      const programTraining: ProgramTrainingData = {
        data: {
          uuid: data?.data?.uuid,
          training: { data: { ...data.data } },
        },
      }

      // Check if notification_ref exists and is a DocumentReference
      if (data.notification_ref && data.notification_ref instanceof DocumentReference) {
        try {
          const notificationSnap = await getDoc(data.notification_ref)
          if (notificationSnap.exists()) {
            programTraining.notificationData = notificationSnap.data() as NotificationData
            programTraining.notification_uuid = notificationSnap.id
          } else {
            console.warn(
              `[mapTrainings] Notification referenced by training_uuid ${data.data.uuid} does not exist.`
            )
            programTraining.notificationData = null
            programTraining.notification_uuid = null
          }
        } catch (error) {
          console.error(
            `[mapTrainings] Error fetching notification for training_uuid ${data.data.uuid}:`,
            error
          )
          programTraining.notificationData = null
          programTraining.notification_uuid = null
        }
      }

      return programTraining
    })
  )

  // Filter out any trainings that are missing required fields
  return programTrainings.filter((training) => training.data.uuid && training.data.training)
}
