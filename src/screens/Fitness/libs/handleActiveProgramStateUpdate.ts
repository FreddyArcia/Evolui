import { deleteTrainingsNotPerformed, updateIsActiveProgram } from '@Evolui/api/firestore/fitness'
import { WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'
import { NotificationDataUpdate } from '../type'
import { deleteFitnessNotifications } from '@Evolui/api/firestore/fitness/notifications'

export const handleActiveProgramStateUpdate = async ({
  program_uuid,
  notifications,
  appStore,
}: {
  program_uuid: string
  notifications: NotificationDataUpdate[] | undefined
  appStore: AppStore | null
}) => {
  const user_uuid = appStore?.user?.user_uuid

  if (!program_uuid || !user_uuid) {
    throw new Error('Program UUID or User UUID is missing')
  }

  try {
    const notifications_uuid: string[] = notifications
      ? notifications.map((entry) => entry.notification_uuid)
      : []

    console.log('notifications_uuid',notifications_uuid)
    const isNotificationDeleted = notifications_uuid.length > 0 ? await deleteFitnessNotifications(user_uuid, notifications_uuid) : true

    const isTrainingDeleted = await handleDataDelete(user_uuid, program_uuid)

    console.log('isNotificationDeleted', isNotificationDeleted)
    console.log('isTrainingDeleted', isTrainingDeleted)

    if (isNotificationDeleted && isTrainingDeleted) {
      const response = await updateIsActiveProgram({
        user_uuid,
        program_uuid,
      })
      return response
    } else {
      throw new Error('Deletion of trainings was unsuccessful')
    }
  } catch (error) {
    console.error('Error in handleActiveProgramStateUpdate:', error)
    // Handle the error appropriately
    return false
  }
}

const handleDataDelete = async (user_uuid: string, program_uuid: string) => {
  try {
    const response = await deleteTrainingsNotPerformed({
      user_uuid,
      program_uuid,
    })
    return response
  } catch (error) {
    console.error('Error in handleDataDelete:', error)
    // Handle the error appropriately
    return false
  }
}
