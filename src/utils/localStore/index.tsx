import * as FileSystem from 'expo-file-system'
import { TrainingData } from '@Evolui/api/training/type'
import { prepareTrainingDataForOffline } from '@Evolui/api/training/util'
import { AppStore } from '@Evolui/store'
import { SetStateAction } from 'react'
import { DateToday } from '../dateToday'
import { logErrorToFirestore } from '../logError'

export async function downloadAndSaveTraining(
  trainingData: TrainingData,
  setAppStore: (args_0: SetStateAction<AppStore | null>) => void
) {
  const updatedTrainingData = await prepareTrainingDataForOffline(trainingData)

  const localDta = { ...updatedTrainingData, added_local_at: DateToday() }
  setAppStore((prev) => ({
    ...prev!,
    local_training: [...(prev?.local_training || []), localDta],
  }))
}

export const removeTrainingById = async (
  trainingId: number,
  appStore: AppStore,
  setAppStore: (update: AppStore | null) => void
) => {
  if (!appStore ?? !appStore.local_training) {
    console.log('No local training data available to remove.')
    return
  }

  const trainingToRemove = appStore.local_training.find((training) => training.id === trainingId)
  if (trainingToRemove) {
    await removeTrainingResources(trainingToRemove)
  }

  const updatedLocalTraining = appStore.local_training.filter(
    (training) => training.id !== trainingId
  )

  setAppStore({
    ...appStore,
    local_training: updatedLocalTraining,
  })
}

export const removeTrainingResources = async (trainingData: TrainingData) => {
  console.log('\n[removeTrainingResources]', trainingData)
  if (trainingData.image) {
    await deleteFile(trainingData.image)
  }

  if (trainingData.equipments) {
    for (let equipment of trainingData.equipments) {
      if (equipment.image) {
        await deleteFile(equipment.image)
      }
    }
  }
  if (trainingData.training_stages.warm_ups?.length! > 0) {
    for (let warm_ups of trainingData.training_stages.warm_ups!) {
      if (warm_ups.resource?.thumbnail) {
        await deleteFile(warm_ups.resource?.thumbnail);
      }
      if (warm_ups.resource?.video) {
        await deleteFile(warm_ups.resource?.video);
      }
    }
  }
  if (trainingData.training_stages.stretchings?.length! > 0) {
    for (let stretchings of trainingData.training_stages.stretchings!) {
      if (stretchings.resource?.thumbnail) {
        await deleteFile(stretchings.resource?.thumbnail);
      }
      if (stretchings.resource?.video) {
        await deleteFile(stretchings.resource?.video);
      }
    }
  }
  if (trainingData.training_stages.trainings?.length! > 0) {
    for (let trainings of trainingData.training_stages.trainings!) {
      if (trainings.resource?.thumbnail) {
        await deleteFile(trainings.resource?.thumbnail);
      }
      if (trainings.resource?.video) {
        await deleteFile(trainings.resource?.video);
      }
    }
  }
}
const deleteFile = async (fileUri: string) => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(fileUri)
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(fileUri)
      console.log(`File deleted successfully: ${fileUri}`)
    } else {
      console.warn(`File does not exist: ${fileUri}`)
    }
  } catch (error) {
    logErrorToFirestore('[deleteFile]', error)
    console.error(`Error deleting file ${fileUri}:`, error)
  }
}
