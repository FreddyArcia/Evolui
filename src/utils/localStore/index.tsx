import AsyncStorage from '@react-native-async-storage/async-storage'
import * as FileSystem from 'expo-file-system'
import { TrainingData } from '@Evolui/api/training/type'
import { prepareTrainingDataForOffline } from '@Evolui/api/training/util'
import { AppStore } from '@Evolui/store'
import { SetStateAction } from 'react'


export async function downloadAndSaveTraining(
  trainingData: TrainingData,
  setAppStore: (args_0: SetStateAction<AppStore | null>) => void
) {
  const updatedTrainingData = await prepareTrainingDataForOffline(trainingData)

  setAppStore((prev) => ({
    ...prev!,
    localTraining: [...(prev?.localTraining || []), updatedTrainingData],
  }))
}

export const removeTrainingById = (
  trainingId: number,
  appStore: AppStore,
  setAppStore: (update: AppStore | null) => void
) => {
  if (!appStore ?? !appStore.localTraining) {
    console.log('No local training data available to remove.')
    return
  }

  const updatedLocalTraining = appStore.localTraining.filter(
    (training) => training.id !== trainingId
  )

  setAppStore({
    ...appStore,
    localTraining: updatedLocalTraining,
  })
}










// Old
export function extractFilename(uri: string) {
  const urlDecodificada = decodeURIComponent(uri)
  const partesRuta = urlDecodificada.split('/')
  const nombreArchivoConParametros = partesRuta[partesRuta.length - 1].split('?')[0]
  return nombreArchivoConParametros
}

export async function downloadResource(
  uriOnlineResource: string,
  uriFileKey: string,
  setCallBack: React.Dispatch<React.SetStateAction<string | null>>
) {
  const fileName = `test/${extractFilename(uriOnlineResource)}`
  const fileUri = FileSystem.documentDirectory + fileName
  try {
    await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory + 'test', {
      intermediates: true,
    })

    const descarga = await FileSystem.downloadAsync(uriOnlineResource, fileUri)
    console.log('Archivo guardado en:', descarga.uri)

    await AsyncStorage.setItem(uriFileKey, descarga.uri)

    setCallBack(descarga.uri)
  } catch (error) {
    console.error(error)
  }
}

export async function deleteResource(
  uriFileKey: string,
  setCallBack: React.Dispatch<React.SetStateAction<string | null>>
) {
  try {
    const uriGuardada = await AsyncStorage.getItem(uriFileKey)
    if (uriGuardada !== null) {
      await FileSystem.deleteAsync(uriGuardada, { idempotent: true })
      console.log('Archivo borrado:', uriGuardada)

      await AsyncStorage.removeItem(uriFileKey)
      console.log('Referencia del archivo borrada de AsyncStorage')
      setCallBack(null)
    }
  } catch (error) {
    console.error('Error al borrar el recurso:', error)
  }
}