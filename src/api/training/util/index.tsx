import * as FileSystem from 'expo-file-system'
import { TrainingData } from '../type'
import { logErrorToFirestore } from '@Evolui/utils/logError';

export async function downloadImageAndUpdateUri(imageUrl: string): Promise<string> {
  const filePath = decodeURIComponent(new URL(imageUrl).pathname);
  const pathSegments = filePath.split('/').filter(segment => segment !== '');
  const fileName = pathSegments.pop(); 
  const directoryPath = pathSegments.join('/'); 
  const fullDirectoryUri = `${FileSystem.documentDirectory}${directoryPath}/`;

  try {
    // Crear directorios intermedios si no existen
    await FileSystem.makeDirectoryAsync(fullDirectoryUri, { intermediates: true });
    const fileUri = `${fullDirectoryUri}${fileName}`;
    console.log('[WEB Uri]\n', imageUrl)
    const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri);
    console.log('[Local Uri]\n', uri)
    return uri;

  } catch (error) {
    logErrorToFirestore('[downloadImageAndUpdateUri]', error)
    console.error('Error downloading the image:', error);
    return '';
  }
}

export async function prepareTrainingDataForOffline(trainingData: TrainingData): Promise<TrainingData> {
  const trainingDataCopy: TrainingData = JSON.parse(JSON.stringify(trainingData));

  if (trainingDataCopy.image) {
    trainingDataCopy.image = await downloadImageAndUpdateUri(trainingDataCopy.image);
  }

  for (let equipment of trainingDataCopy.equipments) {
    if (equipment.image) {
      equipment.image = await downloadImageAndUpdateUri(equipment.image);
    }
  }

  for (let warm_ups of trainingDataCopy.training_stages.warm_ups!) {
    if (warm_ups.resource?.thumbnail) {
      warm_ups.resource.thumbnail = await downloadImageAndUpdateUri(warm_ups.resource?.thumbnail);
    }
    if (warm_ups.resource?.video) {
      warm_ups.resource.video = await downloadImageAndUpdateUri(warm_ups.resource?.video);
    }
  }

  for (let stretchings of trainingDataCopy.training_stages.stretchings!) {
    if (stretchings.resource?.thumbnail) {
      stretchings.resource.thumbnail = await downloadImageAndUpdateUri(stretchings.resource?.thumbnail);
    }
    if (stretchings.resource?.video) {
      stretchings.resource.video = await downloadImageAndUpdateUri(stretchings.resource?.video);
    }
  }

  for (let trainings of trainingDataCopy.training_stages.trainings!) {
    if (trainings.resource?.thumbnail) {
      trainings.resource.thumbnail = await downloadImageAndUpdateUri(trainings.resource?.thumbnail);
    }
    if (trainings.resource?.video) {
      trainings.resource.video = await downloadImageAndUpdateUri(trainings.resource?.video);
    }
  }

  return trainingDataCopy;
}
