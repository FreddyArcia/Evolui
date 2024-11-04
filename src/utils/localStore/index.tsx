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
  setAppStore((prev) => {
    const localTraining = prev?.local_training || [];
    const newLocalTrainingData: TrainingData = {
      ...localDta,
      modified_at: localDta.modified_at || "",
    };
    return {
      ...prev!,
      local_training: [...localTraining, newLocalTrainingData],
    };
  });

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
  if (trainingData?.training_stages?.length! > 0) {
    for (let training_stages of trainingData?.training_stages!) {
      if (training_stages.rounds) {
        for (let rounds of training_stages.rounds) {
          if (rounds.exercises)
            for (let exercises of rounds.exercises) {
              if (exercises.alternative)
                for (let alternative of exercises.alternative) {
                  if (alternative.resource?.video) {
                    await deleteFile(alternative.resource?.video)
                  }
                  if (alternative.resource?.video_thumbnail) {
                    await deleteFile(alternative.resource?.video_thumbnail)
                  }
                  if (alternative.resource?.thumbnail) {
                    await deleteFile(alternative.resource?.thumbnail)
                  }
                }
            }
        }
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
