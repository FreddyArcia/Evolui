import { doc, setDoc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore'

import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { TrainingData } from '@Evolui/api/training/type'
import { CreateFitnessTraining, UpdateTrainingData } from './type'

const folder = 'fitness_training'

// Crear un entrenamiento
export const createFitnessTraining = async (
  traingData: CreateFitnessTraining
): Promise<boolean> => {
  try {
    const docRef = doc(firestore, folder, traingData.user_id)
    await setDoc(docRef, traingData)

    notify('success', {
      params: {
        style: { multiline: 100 },
        title: 'SUCCESS',
        description: `Dados criados!`,
      },
    })

    return true
  } catch (error) {
    logErrorToFirestore('[createFitnessTraining]', error)
    console.error('Error creating traing:', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: 'Os dados da pessoa não foram guardados corretamente!',
      },
    })

    return false
  }
}

// Leer los datos de un entrenamiento
export const getFitnessTraining = async (userUid: string): Promise<TrainingData | null> => {
  try {
    const docRef = doc(firestore, folder, userUid)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return docSnap.data() as TrainingData
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getFitnessTraining', error)
    console.error('Error getting Traing:', error)
    return null
  }
}

// Actualizar datos de un entrenamiento
export const updateFitnessTraining = async (
  updateData: UpdateTrainingData,
  userUid: string
): Promise<boolean> => {
  try {
    const docRef = doc(firestore, folder, userUid)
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
export const deleteFitnessTraining = async (userUid: string): Promise<boolean> => {
  try {
    // Aquí debería implementarse la validación de permisos
    const docRef = doc(firestore, folder, userUid)
    await deleteDoc(docRef)
    return true
  } catch (error) {
    logErrorToFirestore('[deleteFitnessTraining]', error)
    console.error('Error deleting Traing:', error)
    return false
  }
}
