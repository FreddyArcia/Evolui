import * as FileSystem from 'expo-file-system'
import { TrainingData } from '@Evolui/api/training/type'
import { prepareTrainingDataForOffline } from '@Evolui/api/training/util'
import { AppStore } from '@Evolui/store'
import { SetStateAction } from 'react'
import { DateToday } from '../dateToday'

export async function downloadAndSaveTraining(
  trainingData: TrainingData,
  setAppStore: (args_0: SetStateAction<AppStore | null>) => void
) {
  const updatedTrainingData = await prepareTrainingDataForOffline(trainingData)
  
  const localDta = { ...updatedTrainingData, added_local_at: DateToday() }
  setAppStore((prev) => ({
    ...prev!,
    localTraining: [...(prev?.localTraining || []), localDta],
  }))
}

export const removeTrainingById = async (
  trainingId: number,
  appStore: AppStore,
  setAppStore: (update: AppStore | null) => void
) => {
  console.log('\n[removeTrainingById]', appStore.localTraining)
  if (!appStore ?? !appStore.localTraining) {
    console.log('No local training data available to remove.')
    return
  }

  const trainingToRemove = appStore.localTraining.find((training) => training.id === trainingId)
  if (trainingToRemove) {
    await removeTrainingResources(trainingToRemove)
  }

  const updatedLocalTraining = appStore.localTraining.filter(
    (training) => training.id !== trainingId
  )

  setAppStore({
    ...appStore,
    localTraining: updatedLocalTraining,
  })
}

export const removeTrainingResources = async (trainingData: TrainingData) => {
  console.info('\n[Data por borrar]', trainingData)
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
}
const deleteFile = async (fileUri: string) => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(fileUri)
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(fileUri)
      console.log(`File deleted successfully: ${fileUri}`)
    } else {
      console.log(`File does not exist: ${fileUri}`)
    }
  } catch (error) {
    console.error(`Error deleting file ${fileUri}:`, error)
  }
}
