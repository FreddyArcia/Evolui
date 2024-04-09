import * as FileSystem from 'expo-file-system'
import { TrainingData } from '../type'

export async function downloadImageAndUpdateUri(imageUrl: string): Promise<string> {
  const filePath = new URL(imageUrl).pathname;
  const pathSegments = filePath.split('/').filter(segment => segment !== '');
  const fileName = pathSegments.pop();
  const directoryUri = `${FileSystem.documentDirectory}/`;

  try {
    await FileSystem.makeDirectoryAsync(directoryUri, { intermediates: true });
    const fileUri = `${directoryUri}${fileName}`;
    const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri);
    
    return uri;

  } catch (error) {
    console.error('Error downloading the image:', error);
    return '';
  }
}

export async function prepareTrainingDataForOffline(trainingData: TrainingData): Promise<TrainingData> {
  if (trainingData.image) {
    trainingData.image = await downloadImageAndUpdateUri(trainingData.image);
  }

  for (let equipment of trainingData.equipments) {
    if (equipment.image) {
      equipment.image = await downloadImageAndUpdateUri(equipment.image);
    }
  }

  return trainingData;
}
