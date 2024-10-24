import { useState, useCallback, useMemo } from 'react'
import { StagesDataStorePlayer } from '@Evolui/contexts/TrainingContextProps'

import { getRecordById, updateRecord } from '@Evolui/api/firestore/records'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { RecordData, SetsData } from '@Evolui/api/firestore/records/type'
import uuid from 'react-native-uuid'
import { useTrainingPlayerData } from '@Evolui/screens/Fitness/views/TrainingPlayer/hook'
import { getHistories } from '@Evolui/api/firestore/fitness/records'
import moment from 'moment'
import { GetHistoriesData, HistoriesSets } from '@Evolui/api/firestore/fitness/records/type'
import { decodeData } from '@Evolui/utils/decodeData'
import { updateRecordHistory } from '@Evolui/api/firestore/fitness/records/libs/updateRecord'

export const useExerciseHistory = (stagesData: StagesDataStorePlayer) => {
  const { itemActivated, actualStage } = useTrainingPlayerData(stagesData)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { generalData, activeTraining } = stagesData
  const [isLoading, setIsLoading] = useState(true)
  const currentMoment = moment().toString().split(/[ :]+/)
  currentMoment.pop()

  const IDs_collections = {
    training_id: String(generalData?.training_uuid!),
    stage_id: String(actualStage?.id!),
    round_id: String(itemActivated?.round?.id!),
    exercise_id: String(itemActivated?.exercise?.Main_exercise.data?.attributes.uuid!),
    alternative_id: String(
      itemActivated?.altExercise.find((i) => i.is_selected)?.Main_exercise.data?.attributes.uuid!
    ),
  }
  const setsDataLS = useMemo(
    () =>
      Array.from({ length: itemActivated?.round?.sets ?? 1 }, (_, index) => ({
        id: String(uuid.v4()),
        size: 0,
        repit: itemActivated?.altExercise.find((i) => i.is_selected)?.repeats_by_sets ?? 0,
      })),
    [itemActivated]
  )

  const fetchExerciseHistory = useCallback(async (): Promise<{
    historiesRecord: GetHistoriesData[] | null
    currentRecord: GetHistoriesData | null
  } | null> => {
    if (!appStore?.user?.user_uuid) return null

    try {
      const response = await getHistories({
        user_uuid: appStore.user.user_uuid,
        training_uuid: stagesData.generalData?.training_uuid!,
        exercise_uuid: IDs_collections.exercise_id,
      })

      const today = new Date()
      const historiesRecord = response?.filter((record: any) => {
        return decodeData(record.date).uxDate !== ''
      })
      const currentRecord = response?.find((record: any) => {
        return decodeData(record.date).uxDate === decodeData(today).uxDate
      })

      return (
        { historiesRecord: historiesRecord ?? null, currentRecord: currentRecord ?? null } ?? null
      )
    } catch (error) {
      console.error('[fetchExerciseHistory] Error:', error)
      return null
    }
  }, [appStore?.user?.user_uuid, itemActivated, generalData, actualStage])

  const handleUpdateRecord = useCallback(
    async ({
      user_uuid,
      updatedSets,
      exercise_uuid,
      training_uuid,
      history_uuid,
    }: {
      user_uuid: string
      updatedSets: GetHistoriesData
      exercise_uuid: string
      training_uuid: string
      history_uuid: string
    }): Promise<boolean | null> => {
      const success = await updateRecordHistory({
        user_uuid,
        exercise_uuid,
        training_uuid,
        history_uuid,
        data: updatedSets,
      })

      if (success) {
        return true
      } else {
        return null
      }
    },
    []
  )

  return {
    fetchExerciseHistory,
    handleUpdateRecord,
    IDs_collections,
    itemActivated,
    isLoading,
    setsDataLS,
  }
}
