import * as FileSystem from 'expo-file-system'
import { TrainingData } from '../type'

export async function downloadImageAndUpdateUri(imageUrl: string): Promise<string> {
  const fileName = imageUrl.split('/').pop()?.split('?')[0]
  const fileUri = `${FileSystem.documentDirectory}${fileName}`
  try {

    await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory!, { intermediates: true })
    const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri)
    return uri
  } catch (error) {
    console.error('Error downloading the image:', error)
    return ''
  }
}

export async function prepareTrainingDataForOffline(
  trainingData: TrainingData
): Promise<TrainingData> {
  if (trainingData.image) {
    trainingData.uriFileKey = await downloadImageAndUpdateUri(trainingData.image)
  }

  for (let equipment of trainingData.equipments) {
    if (equipment.image) {
      equipment.uriFileKey = await downloadImageAndUpdateUri(equipment.image)
    }
  }

  return trainingData
}
