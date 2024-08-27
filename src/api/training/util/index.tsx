import * as FileSystem from 'expo-file-system'
import { TrainingData } from '../type'
import { logErrorToFirestore } from '@Evolui/utils/logError'

export async function downloadImageAndUpdateUri(imageUrl: string): Promise<string> {
  const filePath = decodeURIComponent(new URL(imageUrl).pathname)
  const pathSegments = filePath.split('/').filter((segment) => segment !== '')
  const fileName = pathSegments.pop()
  const directoryPath = pathSegments.join('/')
  const fullDirectoryUri = `${FileSystem.documentDirectory}${directoryPath}/`

  try {
    // Crear directorios intermedios si no existen
    await FileSystem.makeDirectoryAsync(fullDirectoryUri, { intermediates: true })
    const fileUri = `${fullDirectoryUri}${fileName}`
    // console.log('[WEB Uri]\n', imageUrl)
    const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri)
    // console.log('[Local Uri]\n', uri)
    return uri
  } catch (error) {
    logErrorToFirestore('[downloadImageAndUpdateUri]', error)
    console.error('Error downloading the image:', error)
    return ''
  }
}

export async function prepareTrainingDataForOffline(
  trainingData: TrainingData
): Promise<TrainingData | undefined> {
  const trainingDataCopy: TrainingData = JSON.parse(JSON.stringify(trainingData))

  if (trainingDataCopy.image) {
    trainingDataCopy.image = await downloadImageAndUpdateUri(trainingDataCopy.image)
  }

  for (let equipment of trainingDataCopy.equipments!) {
    if (equipment.image) {
      equipment.image = await downloadImageAndUpdateUri(equipment.image)
    }
  }

  for (let training_stages of trainingDataCopy.training_stages!) {
    if (training_stages.rounds) {
      for (let rounds of training_stages.rounds) {
        if (rounds.exercises) {
          for (let exercises of rounds.exercises) {
            if (exercises.alternative)
              for (let alternative of exercises.alternative) {
                if (alternative.resource?.thumbnail) {
                  alternative.resource.thumbnail = await downloadImageAndUpdateUri(
                    alternative.resource.thumbnail
                  )
                }
                if (alternative.resource?.video) {
                  alternative.resource.video = await downloadImageAndUpdateUri(
                    alternative.resource.video
                  )
                }
                if (alternative.resource?.video_thumbnail) {
                  alternative.resource.video_thumbnail = await downloadImageAndUpdateUri(
                    alternative.resource.video_thumbnail
                  )
                }
              }
          }
        }
      }
    }

    return trainingDataCopy
  }
}
