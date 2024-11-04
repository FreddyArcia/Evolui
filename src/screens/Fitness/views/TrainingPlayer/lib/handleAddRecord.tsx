import { createRecord, getRecords } from '@Evolui/api/firestore/records'
import { RecordData } from '@Evolui/api/firestore/records/type'
import { createFitnessTraining, getFitnessTraining } from '@Evolui/api/firestore/trainings'
import { IDsCollections } from '@Evolui/screens/Fitness/views/ExerciseAdditionalInfo/type'
import { AppStore } from '@Evolui/store'

export const handleAddRecord = async ({
  appStore,
  IDs_collections,
  category,
  setsDataLS,
}: {
  appStore: AppStore | null
  IDs_collections: IDsCollections
  category: string
  setsDataLS: {
    id: string
    size: number
    repit: number
  }[]
}) => {
  const fitnessTrainingExists = await getFitnessTraining(appStore?.user?.user_uuid!)

  if (!fitnessTrainingExists) {
    const prev_data = { user_uuid: appStore?.user?.user_uuid! }
    await createFitnessTraining(prev_data)
  }

  const recordData: RecordData = {
    ...IDs_collections,
    category: category,
    date: new Date().toISOString().split('T')[0],
    sets: setsDataLS,
  }

  const existingRecords = await getRecords(appStore?.user?.user_uuid!)
  const duplicateRecord = existingRecords?.find(
    (record) =>
      record.training_id === recordData.training_id &&
      record.stage_id === recordData.stage_id &&
      record.round_id === recordData.round_id &&
      record.exercise_id === recordData.exercise_id &&
      record.alternative_id === recordData.alternative_id &&
      record.date === recordData.date
  )

  if (!duplicateRecord) {
    await createRecord(recordData, appStore?.user?.user_uuid!)
    console.log('[response] [createRecord]', recordData)
  } 
  // else {
  //   console.info('[info] [createRecord] El Registro ya existe, no se creará nuevamente.')
  // }
}
