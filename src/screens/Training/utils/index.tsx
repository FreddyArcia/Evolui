import { TrainingData, TrainingLocalData, TrainingStages } from '@Evolui/api/training/type'
import { AppStore } from '@Evolui/store'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import { SetStateAction } from 'react'

export interface HandleOffLineModeData {
  type: 'offLineMode' | 'onLineMode'
  id: number
}

export const handleOffLineMode = (
  action: HandleOffLineModeData,
  onLineData: TrainingData,
  appStore: AppStore,
  setAppStore: (args_0: SetStateAction<AppStore | null>) => void
) => {
  if (action.type === 'offLineMode') {
    downloadAndSaveTraining(onLineData, setAppStore)
  }
  if (action.type === 'onLineMode') {
    removeTrainingById(action.id, appStore, setAppStore)
  }
}

export const checkTraining = (
  onLineTrainingData: TrainingData,
  isConnected: boolean,
  localTrainingData: TrainingLocalData[]
): boolean => {
  if (!isConnected) {
    return false
  }

  const localTraining = localTrainingData?.find((training) => training.id === onLineTrainingData.id)

  if (!localTraining) {
    return false
  }

  const localUpdatedDate = new Date(localTraining.modified_at)
  const onlineUpdatedDate = new Date(onLineTrainingData.modified_at)

  const isUpToDate = onlineUpdatedDate > localUpdatedDate
  if (!isUpToDate) {
    console.log('\n[Local training is NOT up-to-date]\n')
  }
  return isUpToDate
}
