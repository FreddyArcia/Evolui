import { useMemo } from 'react'
import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { CategoryPlayer } from '../type'
import { TrainingStageType } from '@Evolui/api/training/type'

const categoryList: Array<CategoryPlayer> = ['warm_ups', 'trainings', 'stretchings']

const useTrainingData = (trainingData: TrainingStorePlayer) => {

  const training_stages = useMemo(() => {
    return trainingData.activeTraining?.training_stages
  }, [trainingData.activeTraining?.training_stages])

  const warm_ups = useMemo(() => {
    return trainingData.activeTraining?.training_stages?.warm_ups
  }, [trainingData.activeTraining?.training_stages?.warm_ups])

  const trainings = useMemo(() => {
    return trainingData.activeTraining?.training_stages?.trainings
  }, [trainingData.activeTraining?.training_stages?.trainings])

  const stretchings = useMemo(() => {
    return trainingData.activeTraining?.training_stages?.stretchings
  }, [trainingData.activeTraining?.training_stages?.stretchings])

  const totalTrainingCount = useMemo(() => {
    return (warm_ups?.length || 0) + (trainings?.length || 0) + (stretchings?.length || 0)
  }, [warm_ups, trainings, stretchings])

  const completedTrainingsCount = useMemo(() => {
    const countDone = (stages: TrainingStageType[]) =>
      stages?.filter((stage: TrainingStageType) => stage.is_done).length || 0
    return countDone(warm_ups!) + countDone(trainings!) + countDone(stretchings!)
  }, [warm_ups, trainings, stretchings])

  const itemActivated = useMemo(() => {
    let itemData = null
    let fineData = false
    if (warm_ups?.length! > 0 && !fineData) {
      itemData = { data: warm_ups?.find((item) => !item.is_done), category: categoryList[0] }
      fineData = !!itemData.data
    }
    if (trainings?.length! > 0 && !fineData) {
      itemData = { data: trainings?.find((item) => !item.is_done), category: categoryList[1] }
      fineData = !!itemData.data
    }
    if (stretchings?.length! > 0 && !fineData) {
      itemData = { data: stretchings?.find((item) => !item.is_done), category: categoryList[2] }
      fineData = !!itemData.data
    }
    if (!fineData) {
      return { data: null, category: null }
    }
    return itemData
  }, [warm_ups, trainings, stretchings, categoryList])

  return {
    training_stages,
    warm_ups,
    trainings,
    stretchings,
    itemActivated,
    totalTrainingCount,
    completedTrainingsCount,
  }
}

export default useTrainingData
