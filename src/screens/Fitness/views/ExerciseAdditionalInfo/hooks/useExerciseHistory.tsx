import { useState, useCallback, useMemo } from 'react'
import { StagesDataStorePlayer } from '@Evolui/contexts/TrainingContextProps'

import {
  getRecordById,
  getRecordsByAlternativeId,
  updateRecord,
} from '@Evolui/api/firestore/records'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { RecordData, SetsData } from '@Evolui/api/firestore/records/type'
import uuid from 'react-native-uuid'
import { useTrainingPlayerData } from '@Evolui/screens/Fitness/views/TrainingPlayer/hook'
import { getRecordByExerciseUuid } from '@Evolui/api/firestore/fitness/records'
import { handleCreateRecord } from '@Evolui/api/firestore/fitness/records/libs/handleCreateRecord'
import moment from 'moment'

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

  const fetchExerciseHistory = useCallback(async (): Promise<RecordData[] | null> => {
    if (!appStore?.user?.user_uuid) return null

    try {
      const getResponse = await getRecordsByAlternativeId({
        ...IDs_collections,
        user_uuid: appStore.user.user_uuid,
      })
      const today = new Date().toISOString().split('T')[0]
      const currentSetRecord = getResponse?.filter((record) => {
        return record.date !== today
      })

      return currentSetRecord || null
    } catch (error) {
      console.error('[fetchExerciseHistory] Error:', error)
      return null
    }
  }, [appStore?.user?.user_uuid, itemActivated, generalData, actualStage])

  const fetchCurrentSets = useCallback(async (): Promise<RecordData | null> => {
    if (!appStore?.user?.user_uuid) return null

    try {
      const response = await getRecordByExerciseUuid({
        user_uuid: appStore.user.user_uuid,
        exercise_uuid: IDs_collections.exercise_id,
      })

      const getResponse = await getRecordsByAlternativeId({
        ...IDs_collections,
        user_uuid: appStore.user.user_uuid,
      })
      const today = new Date()
      const currentSetRecord = response?.find((record: any) => {
        return record.date.toISOString().split('T')[0] === today.toISOString().split('T')[0]
      })
      return currentSetRecord || null
    } catch (error) {
      console.error('[fetchCurrentSets] Error:', error)
      return null
    }
  }, [appStore?.user?.user_uuid, itemActivated, generalData, actualStage])

  const handleUpdateRecord = useCallback(
    async (
      user_uuid: string,
      record_id: string,
      updatedSets: Array<SetsData>
    ): Promise<RecordData | null> => {
      const updateData = { sets: updatedSets }
      const success = await updateRecord(user_uuid, record_id, updateData)

      if (success) {
        const updatedRecord = await getRecordById(user_uuid, record_id)
        return updatedRecord
      } else {
        return null
      }
    },
    []
  )

  return {
    fetchExerciseHistory,
    fetchCurrentSets,
    handleUpdateRecord,
    IDs_collections,
    itemActivated,
    isLoading,
    setsDataLS,
  }
}
