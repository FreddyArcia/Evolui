import { doc, updateDoc, deleteDoc, collection, getDocs, addDoc, getDoc } from 'firebase/firestore'

import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { TasksData } from './type'

const document = 'personal_tasks'
const collectionName = 'tasks'

// Crear
export const createTask = async (
  taskData: Partial<TasksData>,
  user_uuid: string
): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}`
  try {
    const collectionRef = collection(firestore, slug)
    await addDoc(collectionRef, taskData)
    return true
  } catch (error) {
    logErrorToFirestore('[createTask]', error)
    console.error('[Error] [createTask]', error)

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

export const getTasks = async (user_uuid: string): Promise<TasksData[] | null> => {
  const slug = `${document}/${user_uuid}/${collectionName}`

  try {
    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const records: TasksData[] = []
      snapshot.forEach((doc) => {
        records.push({ ...doc.data(), id: doc.id } as TasksData)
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

export const getTaskById = async (
  user_uuid: string,
  task_id: string
): Promise<TasksData | null> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${task_id}`
  try {
    const docRef = doc(firestore, slug)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as TasksData
    } else {
      return null
    }
  } catch (error) {
    console.error('[Error] [getRecordById]:', error)
    return null
  }
}

// Actualizar
export const updateTask = async (
  updateData: Partial<TasksData>,
  user_uuid: string,
  task_id: string
): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${task_id}`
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

// Borrar
export const deleteTask = async (user_uuid: string, task_id: string): Promise<boolean> => {
  const slug = `${document}/${user_uuid}/${collectionName}/${task_id}`
  try {
    const docRef = doc(firestore, slug)
    await deleteDoc(docRef)

    // notify('success', {
    //   params: {
    //     style: { multiline: 100 },
    //     title: 'SUCCESS',
    //     description: `Registro eliminado`,
    //   },
    // })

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
