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
    console.log('[fileUri]\n', fileUri)
    const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri);
    console.log('[NEW uri]\n', uri)
    return uri;

  } catch (error) {
    logErrorToFirestore('[downloadImageAndUpdateUri]', error)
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
