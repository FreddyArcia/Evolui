import { NotificationData, NotificationDataUpdate } from '@Evolui/screens/Fitness/type'
import { getNotificationsCollectionRef } from '../libs/pathBuilder'
import {
  collection,
  doc,
  DocumentData,
  DocumentReference,
  getDocs,
  query,
  QuerySnapshot,
  Timestamp,
  updateDoc,
  where,
  WriteBatch,
  writeBatch,
} from 'firebase/firestore'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { notify } from 'react-native-notificated'
import { firestore } from '@Evolui/firebase/config'

interface NotificationProps {
  user_uuid: string
  notifications: NotificationData[] | NotificationDataUpdate[]
  program_uuid?: string
  trainings_uuid: string[]
}

//CREATE NOTIFICATIONS
export const addFitnessNotifications = async ({
  user_uuid,
  notifications,
  program_uuid,
  trainings_uuid,
}: NotificationProps): Promise<string[] | []> => {
  try {
    // Validate that the number of notifications matches the number of trainings_uuid
    if (notifications.length !== trainings_uuid.length) {
      console.error(
        `[addFitnessNotifications] Mismatch in counts: ${notifications.length} notifications and ${trainings_uuid.length} trainings_uuid.`
      )
      notify('info', {
        params: {
          title: 'ERROR',
          description: 'The number of notifications does not match the number of training UUIDs.',
        },
      })
      return []
    }

    if (notifications.length === 0) {
      console.log('[addFitnessNotifications] No notifications to add.')
      return []
    }

    // Get the reference to the notifications collection
    const notificationsCollectionRef = getNotificationsCollectionRef(user_uuid)

    // Initialize a batch for atomic writes
    const batch = writeBatch(notificationsCollectionRef.firestore)

    // Array to hold the generated document IDs
    const generatedDocpaths: string[] = []

    for (let i = 0; i < notifications.length; i++) {
      const notification = notifications[i]
      const training_uuid = trainings_uuid[i]

      // Create a new document reference with an auto-generated ID
      const newNotificationDocRef = doc(notificationsCollectionRef)

      // Prepare the notification data with additional fields
      const notificationData = {
        ...notification,
        created_at: Timestamp.now(),
        status: 'pending',
        program_uuid,
        training_uuid,
        uuid: newNotificationDocRef.id,
      }

      // Set the document in the batch
      batch.set(newNotificationDocRef, notificationData)

      // Add the document ID to the array
      generatedDocpaths.push(newNotificationDocRef.path)
    }

    // Commit the batch
    await batch.commit()

    console.log(
      `[addFitnessNotifications] Successfully added ${generatedDocpaths.length} notification(s).`
    )
    return generatedDocpaths
  } catch (error) {
    // Log the error to Firestore
    await logErrorToFirestore('[addFitnessNotifications]', error)
    console.error('[Error] [addFitnessNotifications]', error)

    // Notify the user about the error
    notify('info', {
      params: {
        title: 'ERROR',
        description: `Failed to add notifications: ${String(error)}`,
      },
    })

    return []
  }
}

//GET PENDING NOTIFICATIONS
export const getPendingNotifications = async (
  user_uuid: string
): Promise<NotificationData[] | []> => {
  try {
    // Get the reference to the notifications collection
    const notificationsCollectionRef = getNotificationsCollectionRef(user_uuid)

    const notificationsQuery = query(notificationsCollectionRef, where('status', '==', 'pending'))

    const notificationsSnapshot: QuerySnapshot<DocumentData> = await getDocs(notificationsQuery)

    if (notificationsSnapshot.empty) {
      console.log('[getProgramActive] No notifications found for user:', user_uuid)
      return []
    }

    const notificationsData: NotificationData[] = []

    notificationsSnapshot.forEach((doc) => notificationsData.push(doc.data() as NotificationData))

    return notificationsData
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[getPendingNotifications]', error)
    console.error('[Error] [getPendingNotifications]', error)
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })
    return []
  }
}

//UPDATE NOTIFICATION STATUS
export const updateNotificationStatus = async (
  user_uuid: string,
  notification_uuid: string,
  newStatus: string
): Promise<boolean> => {
  try {
    const notificationDocRef = doc(
      firestore,
      `fitness/${user_uuid}/notifications/${notification_uuid}`
    ) // Adjust your Firestore path
    await updateDoc(notificationDocRef, {
      status: newStatus,
    })
    console.log(`Notification ${notification_uuid} updated to status: ${newStatus}`)
    return true
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[updateNotificationStatus]', error)
    console.error('[Error] [updateNotificationStatus]', error)

    // Notify the user about the error
    notify('info', {
      params: {
        title: 'ERROR',
        description: `Failed to update notifications: ${String(error)}`,
      },
    })

    return false
  }
}

//UPDATE NOTIFICATIONS FITNESS DATA (HOUR AND DATE)
export const updateFitnessNotifications = async (
  user_uuid: string,
  updates: NotificationDataUpdate[]
): Promise<string[] | []> => {
  if (!updates || updates.length === 0) {
    console.warn('[updateFitnessNotifications] No updates provided.')
    return []
  }

  try {
    // 1. Initialize a Firestore batch
    const batch: WriteBatch = writeBatch(firestore)
    const updatedNotificationsPaths: string[] = []

    // 2. Iterate through each update request
    updates.forEach((update) => {
      const { notification_uuid, data } = update

      // Reference to the notification document
      const notificationDocRef = doc(
        firestore,
        `fitness/${user_uuid}/notifications/${notification_uuid}`
      )

      // Prepare the update data
      const updateData = {
        date: data?.date,
        hour: data?.hour,
      }

      // Add the update operation to the batch
      batch.update(notificationDocRef, updateData)

      // Store the path to the document
      updatedNotificationsPaths.push(notificationDocRef.path)
    })

    // 4. Commit the batch
    await batch.commit()

    console.log(
      `[updateFitnessNotifications] Successfully updated ${updates.length} notification(s).`
    )
    return updatedNotificationsPaths
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[updateFitnessNotifications]', error)
    console.error('[Error] [updateFitnessNotifications]', error)

    // Notify the user about the error
    notify('info', {
      params: {
        title: 'ERROR',
        description: `Failed to update notifications: ${String(error)}`,
      },
    })

    return []
  }
}

//DELETE NOTIFICATION
export const deleteFitnessNotifications = async (
  user_uuid: string,
  notifications_uuids: string[]
): Promise<boolean> => {
  if (!notifications_uuids || notifications_uuids.length === 0) {
    console.warn('[deleteFitnessNotifications] No notification UUIDs provided for deletion.')
    return false
  }

  try {
    // 1. Initialize a Firestore batch
    const batch: WriteBatch = writeBatch(firestore)

    // 2. Reference to the notifications collection
    const notificationsCollectionRef = collection(firestore, `fitness/${user_uuid}/notifications`)

    // 3. Add delete operations for each notification
    notifications_uuids.forEach((notification_uuid) => {
      const notificationDocRef = doc(notificationsCollectionRef, notification_uuid)
      batch.delete(notificationDocRef)
    })

    // 4. Commit the batch
    await batch.commit()

    console.log(
      `[deleteFitnessNotifications] Successfully deleted ${notifications_uuids.length} notification(s).`
    )
    return true
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[deleteFitnessNotifications]', error)
    console.error('[Error] [deleteFitnessNotifications]', error)
    notify('error', {
      params: {
        title: 'Deletion Error',
        description: `Failed to delete notifications: ${String(error)}`,
      },
    })
    return false
  }
}
