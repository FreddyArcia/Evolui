import { doc, updateDoc, deleteDoc, collection, getDocs, addDoc, getDoc } from 'firebase/firestore'

import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { RecordData, UpdateRecordsData } from './type'

const document = 'fitness_training'
const collectionName = 'records'

// Crear un Record
export const createRecord = async (recordData: RecordData, user_uuid: string): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}`
  try {
    const collectionRef = collection(firestore, slug)
    await addDoc(collectionRef, recordData)
    return true
  } catch (error) {
    logErrorToFirestore('[createRecord]', error)
    console.error('[Error] [createRecord]', error)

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

export const getRecords = async (user_uuid: string): Promise<RecordData[] | null> => {
  const slug = `${document}/${user_uuid}/${collectionName}`

  try {
    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const records: RecordData[] = []
      snapshot.forEach((doc) => {
        records.push({ ...doc.data(), id: doc.id } as RecordData)
      })
      return records
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getRecords]', error)
    console.error('[Error] [getRecords]', error)
    return null
  }
}

export const getRecordById = async (
  user_uuid: string,
  record_id: string
): Promise<RecordData | null> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${record_id}`
  try {
    const docRef = doc(firestore, slug)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as RecordData
    } else {
      return null
    }
  } catch (error) {
    console.error('[Error] [getRecordById]:', error)
    return null
  }
}

// Actualizar datos de un entrenamiento
export const updateRecord = async (
  user_uuid: string,
  record_id: string,
  updateData: Partial<RecordData>
): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${record_id}/program/idprogram`
  try {
    const docRef = doc(firestore, slug)
    await updateDoc(docRef, updateData)
    return true
  } catch (error) {
    logErrorToFirestore('[UpdateRecord]', error)
    console.error('[Error] [updateRecord]:', error)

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
export const deleteRecord = async (user_uuid: string, record_id: string): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${record_id}`
  try {
    const docRef = doc(firestore, slug)
    await deleteDoc(docRef)

    notify('success', {
      params: {
        style: { multiline: 100 },
        title: 'SUCCESS',
        description: `Registro eliminado`,
      },
    })

    return true
  } catch (error) {
    logErrorToFirestore('[deleteRecord]', error)
    console.error('[Error] [deleteRecord]:', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: 'O registro não foi deletado corretamente!',
      },
    })

    return false
  }
}
