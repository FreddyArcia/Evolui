import { doc, setDoc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore'

import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { FitnessTraining, UpdateTrainingData } from './type'

const colection = 'fitness_training'

// Crear un entrenamiento
export const createFitnessTraining = async (
  data: FitnessTraining
): Promise<boolean> => {
  try {
    const docRef = doc(firestore, colection, data.user_uuid)
    await setDoc(docRef, data)
    return true
  } catch (error) {
    logErrorToFirestore('[createFitnessTraining]', error)
    console.error('[Error] [createFitnessTraining]:', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })

    return false
  }
}

// Leer los datos de un entrenamiento
export const getFitnessTraining = async (user_uuid: string): Promise<FitnessTraining | null> => {
  try {
    const docRef = doc(firestore, colection, user_uuid)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return docSnap.data() as FitnessTraining
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getFitnessTraining]', error)
    console.error('[Error] [getFitnessTraining]:', error)
    return null
  }
}

// Actualizar datos de un entrenamiento
export const updateFitnessTraining = async (
  updateData: UpdateTrainingData,
  user_uuid: string
): Promise<boolean> => {
  try {
    const docRef = doc(firestore, colection, user_uuid)
    await updateDoc(docRef, updateData)

    notify('success', {
      params: {
        style: { multiline: 100 },
        title: 'SUCCESS',
        description: `Datos actualizados`,
      },
    })

    return true
  } catch (error) {
    logErrorToFirestore('[updateFitnessTraining]', error)
    console.error('Error updating Traing:', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: 'Os dados da pessoa não foram guardados corretamente!',
      },
    })

    return false
  }
}

// Borrar una entrenamiento
export const deleteFitnessTraining = async (user_uuid: string): Promise<boolean> => {
  try {
    // Aquí debería implementarse la validación de permisos
    const docRef = doc(firestore, colection, user_uuid)
    await deleteDoc(docRef)
    return true
  } catch (error) {
    logErrorToFirestore('[deleteFitnessTraining]', error)
    console.error('Error deleting Traing:', error)
    return false
  }
}
