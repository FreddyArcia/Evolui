import * as FileSystem from 'expo-file-system'
import { TrainingData } from '../type'
import { logError } from '@Evolui/utils/logError';

export async function downloadImageAndUpdateUri(imageUrl: string): Promise<string> {
  const filePath = new URL(imageUrl).pathname;
  const pathSegments = filePath.split('/').filter(segment => segment !== '');
  const fileName = pathSegments.pop();
  const directoryUri = `${FileSystem.documentDirectory}`;

  try {
    await FileSystem.makeDirectoryAsync(directoryUri, { intermediates: true });
    const fileUri = `${directoryUri}${fileName}`;
    console.log('[fileUri]\n', fileUri)
    const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri);
    console.log('[NEW uri]\n', uri)
    return uri;

  } catch (error) {
    logError(error)
    console.error('Error downloading the image:', error);
    return '';
  }
}

export async function prepareTrainingDataForOffline(trainingData: TrainingData): Promise<TrainingData> {
  const trainingDataCopy = JSON.parse(JSON.stringify(trainingData));

  if (trainingDataCopy.image) {
    trainingDataCopy.image = await downloadImageAndUpdateUri(trainingDataCopy.image);
  }

  for (let equipment of trainingDataCopy.equipments) {
    if (equipment.image) {
      equipment.image = await downloadImageAndUpdateUri(equipment.image);
    }
  }

  return trainingDataCopy;
}
