import { StagesDataStorePlayer } from '@Evolui/contexts'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import moment from 'moment'
import { useTrainingPlayerData } from '../../TrainingPlayer/hook'
import { useAddRecordExercise } from '@Evolui/hooks/api/history/useAddRecord'
import { ExerciseAttributes } from '@Evolui/api/strapi/exercises/type'
import { useEffect, useState } from 'react'
import { validateRecordWithinLastHour } from '@Evolui/api/firestore/fitness/records/libs/validateRecordWithinLastHour'

export const useExercise = ({
  stagesData,
  exercise_uuid,
  training_uuid,
}: {
  stagesData: StagesDataStorePlayer
  exercise_uuid: string
  training_uuid: string
}) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { itemActivated } = useTrainingPlayerData(stagesData)
  const { fetchAddRecord } = useAddRecordExercise()
  const [exerciseActive, setExerciseActive] = useState(false)

  const currentMoment = moment().toString().split(/[ :]+/)
  currentMoment.pop()
  const setsCount = itemActivated?.round?.sets || 0
  const repeatsBySets = itemActivated?.exercise?.repeats_by_sets ?? 1

  const arrayOfSets = Array.from({ length: setsCount }, (_, index) => ({
    id: index + 1,
    hits: repeatsBySets,
    weight: 0,
  }))

  const addNewRecord = async () => {
    const data = {
      user_uuid: appStore?.user?.user_uuid!,
      exercise_uuid: exercise_uuid,
      training_uuid: training_uuid,
      history_uuid: `30d13b49-${currentMoment.join('-')}`,
      program_uuid: stagesData.generalData?.program_uuid,
      date: new Date(),
      sets: arrayOfSets,
    }
    const response = await fetchAddRecord(data)
    console.log('[useExercise] [addNewRecord] [fetchAddRecord] [response]', response)
  }

  const getExerciseActiveData = (): ExerciseAttributes => {
    const altExercise = itemActivated?.altExercise.find((i) => i.is_selected)
    if (!altExercise) return itemActivated?.exercise?.Main_exercise.data?.attributes!
    return altExercise.Main_exercise.data?.attributes!
  }

  const handleValidateRecord = async () => {
    try {
      if (!appStore?.user?.user_uuid || !exercise_uuid) {
        return null
      }
      const response = await validateRecordWithinLastHour({
        user_uuid: appStore?.user?.user_uuid,
        exercise_uuid: exercise_uuid,
        training_uuid: training_uuid,
      })

      if (!response) {
        await addNewRecord()
      }
      return response
    } catch (error) {
      console.error('[handleValidateRecord] [error]', error)
      return null
    }
  }
  useEffect(() => {
    if (getExerciseActiveData()?.uuid! === exercise_uuid) {
      handleValidateRecord()
    }
  }, [itemActivated])

  useEffect(() => {
    if (getExerciseActiveData()?.uuid! === exercise_uuid) {
      setExerciseActive(true)
    } else {
      setExerciseActive(false)
    }
  }, [stagesData, itemActivated])

  return { addNewRecord, itemActivated, getExerciseActiveData, exerciseActive }
}
