import { useContext, useState, useCallback, useMemo } from 'react'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useTrainingData } from '@Evolui/screens/TrainingPlayer/hook'
import { getRecordById, getRecords, updateRecord } from '@Evolui/api/firestore/records'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { RecordData, SetsData } from '@Evolui/api/firestore/records/type'
import uuid from 'react-native-uuid'

export const useExerciseHistory = () => {
  const { trainingData } = useContext(TrainingContext)
  const { itemActivated, actualStage } = useTrainingData(trainingData)
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { generalData } = trainingData
  const [isLoading, setIsLoading] = useState(true)

  const IDs_collections = {
    training_id: String(generalData?.id),
    stage_id: String(actualStage.id),
    round_id: String(itemActivated.round?.id),
    exercise_id: String(itemActivated.exercise?.id),
    alternative_id: String(itemActivated.exercise?.alternative.find((i) => i.is_selected)?.id),
  }
  const { training_id, stage_id, round_id, exercise_id, alternative_id } = IDs_collections
  const setsDataLS = useMemo(
    () =>
      Array.from({ length: itemActivated.round?.sets ?? 1 }, (_, index) => ({
        id: String(uuid.v4()),
        size: 0,
        repit: itemActivated.exercise?.alternative.find((i) => i.is_selected)?.repeats_by_sets ?? 0,
      })),
    [itemActivated]
  )



  const fetchExerciseHistory = useCallback(async (): Promise<RecordData[] | null> => {
    if (!appStore?.user?.user_uuid) return null

    try {
      const getResponse = await getRecords(appStore.user.user_uuid)
      console.log('[response] [getRecords] [fetchExerciseHistory]', getResponse)

      const exerciseHistory = getResponse?.filter(
        (record) =>
          record.training_id === training_id &&
          record.stage_id === stage_id &&
          record.round_id === round_id &&
          record.exercise_id === exercise_id &&
          record.alternative_id === alternative_id
      )

      return exerciseHistory || null
    } catch (error) {
      console.error('[fetchExerciseHistory] Error:', error)
      return null
    }
  }, [appStore?.user?.user_uuid, itemActivated, generalData, actualStage])

  const fetchCurrentSets = useCallback(async (): Promise<RecordData | null> => {
    if (!appStore?.user?.user_uuid) return null

    try {
      const getResponse = await getRecords(appStore.user.user_uuid)
      console.log('[response] [getRecords] [fetchCurrentSets]', getResponse)
      const today = new Date().toISOString().split('T')[0] // Obtener fecha actual en formato YYYY-MM-DD
      const currentSetRecord = getResponse?.find((record) => {
        return (
          record.date === today &&
          record.training_id === training_id &&
          record.stage_id === stage_id &&
          record.round_id === round_id &&
          record.exercise_id === exercise_id &&
          record.alternative_id === alternative_id
        )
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
    trainingData,
    fetchExerciseHistory,
    fetchCurrentSets,
    handleUpdateRecord,
    IDs_collections,
    itemActivated,
    isLoading,
    setsDataLS,
  }
}
