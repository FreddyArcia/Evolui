import { TrainingData } from '@Evolui/api/training/type'
import { AppStore } from '@Evolui/store'
import { downloadAndSaveTraining, removeTrainingById } from '@Evolui/utils/localStore'
import { SetStateAction } from 'react'

interface HandleOffLineModeData {
  action: 'offLineMode' | 'onLineMode'
  id: number
}

export const handleOffLineMode = (
  data: HandleOffLineModeData,
  onLineData: TrainingData,
  appStore: AppStore,
  setAppStore: (args_0: SetStateAction<AppStore | null>) => void
) => {
  if (data.action === 'offLineMode') {
    downloadAndSaveTraining(onLineData, setAppStore)
  }
  if (data.action === 'onLineMode') {
    removeTrainingById(data.id, appStore, setAppStore)
  }
}

export const checkTraining = (
  onLineTrainingData: TrainingData,
  isConnected: boolean,
  appStore: AppStore
): boolean => {
  if (!isConnected) {
    console.log('No internet connection available.')
    return false
  }

  const localTraining = appStore.localTraining?.find(
    (training) => training.id === onLineTrainingData.id
  )

  if (!localTraining) {
    console.log('Training not found locally.')
    return false
  }

  const localUpdatedDate = new Date(localTraining.last_updated)
  const onlineUpdatedDate = new Date(onLineTrainingData.last_updated)

  const isUpToDate = onlineUpdatedDate > localUpdatedDate
  if (!isUpToDate) {
    console.log('Local training is not up-to-date.')
  }
  return isUpToDate
}
