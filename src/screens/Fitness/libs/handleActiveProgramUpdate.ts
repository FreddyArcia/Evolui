import { updateActiveProgram } from '@Evolui/api/firestore/fitness'
import { ProgramTrainingData, WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'
import { NotificationData, NotificationDataUpdate } from '../type'
import {
  addFitnessNotifications,
  deleteFitnessNotifications,
  updateFitnessNotifications,
} from '@Evolui/api/firestore/fitness/notifications'

export const handleActiveProgramUpdate = async ({
  calendarData,
  notifications,
  program_uuid,
  appStore,
}: {
  calendarData: ProgramTrainingData[] | null
  notifications: NotificationDataUpdate[] | undefined
  program_uuid: string
  appStore: AppStore | null
}) => {
  if (calendarData && program_uuid && appStore?.user?.user_uuid) {
    const user_uuid = appStore?.user?.user_uuid
    let paths: string[] = []
    try {
      if (notifications && notifications[0].data) {
        //There are notifications data (Update or Create)
        if (calendarData[0].notification_uuid) {
          //Update - already has notifications_uuid
          paths = await updateFitnessNotifications(user_uuid, notifications!)
        } else {
          //Create - does not have notifications_uuid
          const trainings_uuid = calendarData
            .map((day) => day.data.training.data?.training_uuid)
            .filter((uuid): uuid is string => uuid !== undefined)

          const handledNotifications: NotificationData[] = notifications.map((entry) => entry.data!)

          console.log(handledNotifications)
          paths = await addFitnessNotifications({
            user_uuid: appStore?.user?.user_uuid!,
            notifications: handledNotifications,
            trainings_uuid,
            program_uuid,
          })
        }
      } else {
        //There are no notifications data (Delete)
        const notifications_uuid: string[] = notifications
          ? notifications.map((entry) => entry.notification_uuid)
          : []

        await deleteFitnessNotifications(user_uuid, notifications_uuid)
      }

      if (paths.length > 0) {
        //There are reference paths to be added
        const response = await updateActiveProgram({
          user_uuid: appStore?.user?.user_uuid,
          program_uuid: program_uuid,
          data: calendarData,
          notifications_paths: paths,
        })

        return response
      } else {
        //There are not reference paths to be added
        console.log('VIM POR AQUI!')
        const response = await updateActiveProgram({
          user_uuid: appStore?.user?.user_uuid,
          program_uuid: program_uuid,
          data: calendarData,
        })
        return response
      }
    } catch (error) {
      console.error('Error in handleFirebaseSave:', error)
      // Handle the error appropriately
      return false
    }
  }
}
