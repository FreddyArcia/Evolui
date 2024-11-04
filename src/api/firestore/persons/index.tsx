import { doc, setDoc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore'
import { Person, UpdatePersonData } from './type'
import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'

// Crear una persona
export const createPerson = async (personData: Person, user_uuid: string): Promise<boolean> => {
  const name = 'createPerson'
  try {
    const docRef = doc(firestore, 'persons', user_uuid)
    await setDoc(docRef, personData)

    notify('success', {
      params: {
        style: { multiline: 100 },
        title: 'SUCCESS',
        description: `Dados criados!`,
      },
    })

    return true
  } catch (error) {
    logErrorToFirestore(`[${name}]`, error)
    console.error(`[${name}]`, error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: `[${name}] Os dados da pessoa não foram guardados corretamente!`,
      },
    })

    return false
  }
}

// Leer los datos de una persona
export const getPerson = async (user_uuid: string): Promise<Person | null> => {
  try {
    const docRef = doc(firestore, 'persons', user_uuid)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return docSnap.data() as Person
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getPerson]', error)
    console.error('Error getting person:', error)
    return null
  }
}

// Actualizar datos de una persona
export const updatePerson = async (
  updateData: UpdatePersonData,
  user_uuid: string
): Promise<boolean> => {
  try {
    const docRef = doc(firestore, 'persons', user_uuid)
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
    logErrorToFirestore('[updatePerson]', error)
    console.error('[Error] [updatePerson]', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: 'Os dados da pessoa não foram guardados corretamente!',
      },
    })

    return false
  }
}

// Borrar una persona
export const deletePerson = async (user_uuid: string): Promise<boolean> => {
  try {
    // Aquí debería implementarse la validación de permisos
    const docRef = doc(firestore, 'persons', user_uuid)
    await deleteDoc(docRef)
    return true
  } catch (error) {
    logErrorToFirestore('[deletePerson]', error)
    console.error('Error deleting person:', error)
    return false
  }
}
