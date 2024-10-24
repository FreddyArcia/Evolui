import { addFitnessNotifications } from '@Evolui/api/firestore/fitness/notifications'
import { TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { useAddIsolatedTrainingsSchedule } from '@Evolui/hooks/api/training-isolateds/useAddIsolatedTrainingsSchedule'
import { useDeleteIsolatedTraining } from '@Evolui/hooks/api/training-isolateds/useDeleteIsolatedTraining'
import { AppStore } from '@Evolui/store'
import moment from 'moment'

export const handleIsolatedTrainingsSchedule = async ({
  calendarData,
  notifications,
  appStore,
}: {
  calendarData: TrainingDayData[] | null
  notifications: any[] | undefined
  appStore: AppStore | null
}) => {
  if (!calendarData) {
    console.log('no data')
    return
  }

  const user_uuid = appStore?.user?.user_uuid

  const { handleDeleteIsolatedTraining } = useDeleteIsolatedTraining()
  const { handleAddIsolatedTrainingsSchedule } = useAddIsolatedTrainingsSchedule()

  if (!calendarData[0].data?.training_uuid) {
    return
  }

  let training_uuid = calendarData[0].data?.training_uuid

/*   const isDeleted = await handleDeleteIsolatedTraining(user_uuid!, training_uuid)*/
 
  const base_uuid = training_uuid.split('-')[0]

  const currentMoment = moment().toString().split(/[ :]+/)
  currentMoment.pop()
  currentMoment.shift()
  const resultString = currentMoment.join('-')

  const trainings_uuid: string[] = []
  let trainingNumber = 0

  calendarData.forEach((training) => {
    trainingNumber++
    const formattedIndex = String(trainingNumber).padStart(3, '0')
    trainings_uuid.push(`${base_uuid}-${resultString}-${formattedIndex}`)
  })

  let paths

  if (notifications) {
    paths = await addFitnessNotifications({
      user_uuid: appStore?.user?.user_uuid!,
      notifications,
      trainings_uuid,
    })
  }

  if (paths) {
    await handleAddIsolatedTrainingsSchedule(
      user_uuid!,
      trainings_uuid,
      calendarData,
      notifications
    )
  } else {
    await handleAddIsolatedTrainingsSchedule(
      user_uuid!,
      trainings_uuid,
      calendarData,
      notifications
    )
  }
}
