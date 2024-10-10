import { doc, deleteDoc, collection, getDocs, addDoc, setDoc } from 'firebase/firestore'

import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { WishedProgramData, WishedTrainingData } from './type'

const program = 'fitness_programs'
const training = 'fitness_training'
const collectionName = 'wished'

// Crear
export const addWishedProgram = async ({
  program_uuid,
  user_uuid,
}: {
  program_uuid: string
  user_uuid: string
}): Promise<boolean> => {
  const slug = `${program}/${user_uuid}/${collectionName}/${program_uuid}`
  try {
    const docRef = doc(firestore, slug)
    console.log('[PREV] [addWishedProgram]', {program_uuid, user_uuid, slug})
    await setDoc(docRef, { program_uuid })
    return true
  } catch (error) {
    logErrorToFirestore('[api] [addWishedProgram]', error)
    console.error('[Error] [addWishedProgram]', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })

    return false
  }
}

export const addWishedTraining = async ({
  training_uuid,
  user_uuid,
}: {
  training_uuid: string
  user_uuid: string
}): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${training_uuid}`
  try {
    const docRef = doc(firestore, slug)
    await setDoc(docRef, { training_uuid })
    return true
  } catch (error) {
    logErrorToFirestore('[addWishedTraining]', error)
    console.error('[Error] [addWishedTraining]', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })

    return false
  }
}

// Leer
export const getWishedProgram = async (
  user_uuid: string
): Promise<Array<WishedProgramData> | null> => {
  const slug = `${program}/${user_uuid}/${collectionName}`

  console.log('[Firestore Path]:', slug);
  try {
    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const trainingUUIDs: Array<WishedProgramData> = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        if (data && data.program_uuid) {
          trainingUUIDs.push({ program_uuid: data.program_uuid })
        }
      })
      return trainingUUIDs
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getDesiredTrainings]', error)
    console.error('[Error] [getDesiredTrainings]', error)
    return null
  }
}

export const getWishedTraining = async (
  user_uuid: string
): Promise<Array<WishedTrainingData> | null> => {
  const slug = `${training}/${user_uuid}/${collectionName}`
  console.log('[Firestore Path]:', slug);
  try {
    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const trainingUUIDs: Array<WishedTrainingData> = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        if (data && data.training_uuid) {
          trainingUUIDs.push({ training_uuid: data.training_uuid })
        }
      })
      return trainingUUIDs
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getDesiredTrainings]', error)
    console.error('[Error] [getDesiredTrainings]', error)
    return null
  }
}

// Borrar
export const deleteWishedProgram = async ({
  program_uuid,
  user_uuid,
}: {
  program_uuid: string
  user_uuid: string
}): Promise<boolean> => {
  const slug = `${program}/${user_uuid}/${collectionName}/${program_uuid}`
  try {
    const docRef = doc(firestore, slug)
    await deleteDoc(docRef)

    return true
  } catch (error) {
    logErrorToFirestore('[deleteRecord]', error)
    console.error('[Error] [deleteRecord]:', error)

    return false
  }
}

export const deleteWishedTraining = async ({
  training_uuid,
  user_uuid,
}: {
  training_uuid: string
  user_uuid: string
}): Promise<boolean> => {
  const slug = `${training}/${user_uuid}/${collectionName}/${training_uuid}`
  try {
    const docRef = doc(firestore, slug)
    await deleteDoc(docRef)

    return true
  } catch (error) {
    logErrorToFirestore('[deleteRecord]', error)
    console.error('[Error] [deleteRecord]:', error)

    return false
  }
}
