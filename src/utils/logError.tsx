import RNFS from 'react-native-fs';

const path = RNFS.DocumentDirectoryPath + '/log.txt';

export const logError = async (error: any) => {
  const date = new Date().toISOString();
  const errorMessage = `${date}: ${error}\n`;
  await RNFS.appendFile(path, errorMessage, 'utf8')
    .catch(err => console.error('Error writing to file', err));
};
