import { updateActiveProgram } from '@Evolui/api/firestore/fitness'
import { ProgramTrainingData, WeekTrainingData } from '@Evolui/api/firestore/fitness/type'
import { AppStore } from '@Evolui/store'
import { MutableRefObject } from 'react'
import { NotificationData, NotificationDataUpdate } from '../type'
import {
  addFitnessNotifications,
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
    let paths
    try {



      if (notifications && notifications.length > 0) {
        if (calendarData[0].notification_uuid) {
          console.log('AQUI')
          paths = await updateFitnessNotifications(user_uuid, notifications!)
        } else {
          console.log('tive que vir por aqui')
          const trainings_uuid = calendarData
            .map((day) => day.data.training.data?.training_uuid)
            .filter((uuid): uuid is string => uuid !== undefined)

          const handledNotifications: NotificationData[] = notifications.map(entry => entry.data!)

          console.log(handledNotifications)
           paths = await addFitnessNotifications({
            user_uuid: appStore?.user?.user_uuid!,
            notifications: handledNotifications,
            trainings_uuid,
            program_uuid,
          }) 
        }
      } else {
        console.log("VOU APAGAR")
      }

      /* const response = await updateActiveProgram({
        user_uuid: appStore?.user?.user_uuid,
        program_uuid: program_uuid,
        data: calendarData,
      })
      return response */
    } catch (error) {
      console.error('Error in handleFirebaseSave:', error)
      // Handle the error appropriately
      return false
    }
  }
}
