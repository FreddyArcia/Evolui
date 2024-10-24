import {
  doc,
  deleteDoc,
  collection,
  getDocs,
  addDoc,
  setDoc,
  query,
  where,
  getDoc,
} from 'firebase/firestore'

import { firestore } from '@Evolui/firebase/config'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { AddRecordResponse, GetHistoriesData, GetHistoriesResponse, HistoriesSets } from './type'

const main = 'fitness'
const records = 'records'
const trainings = 'trainings'
const histories = 'histories'

export const addRecord = async ({
  exercise_uuid,
  user_uuid,
}: {
  exercise_uuid: string
  user_uuid: string
}): Promise<boolean> => {
  const slug = `${main}/${user_uuid}/${records}/${exercise_uuid}`
  try {
    if (!exercise_uuid) return false
    const docRef = doc(firestore, slug)
    console.log('[PREV] [addRecord]', { exercise_uuid, user_uuid, slug })
    await setDoc(docRef, { exercise_uuid })
    return true
  } catch (error) {
    logErrorToFirestore('[api] [addRecord]', error)
    console.error('[Error] [addRecord]', error)
    return false
  }
}

export const addTraining = async ({
  program_uuid = null,
  exercise_uuid,
  training_uuid,
  user_uuid,
}: {
  program_uuid: string | null
  exercise_uuid: string
  training_uuid: string
  user_uuid: string
}): Promise<boolean> => {
  const slug = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}`
  try {
    const slug = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}`
    if (!training_uuid || !exercise_uuid || !user_uuid) return false
    const docRef = doc(firestore, slug)
    console.log('[PREV] [addTraining]', { program_uuid, training_uuid, user_uuid, slug })
    await setDoc(docRef, { program_uuid, training_uuid })
    return true
  } catch (error) {
    logErrorToFirestore('[api] [addTraining]', error)
    console.error('[Error] [addTraining]', error)
    return false
  }
}

export const addHistory = async ({
  exercise_uuid,
  training_uuid,
  history_uuid,
  user_uuid,
  sets,
  date,
}: {
  exercise_uuid: string
  training_uuid: string
  history_uuid: string
  user_uuid: string
  sets: Array<HistoriesSets>
  date: Date
}): Promise<boolean> => {
  const slug = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}/${histories}/${history_uuid}`
  try {
    if (!training_uuid || !exercise_uuid || !user_uuid || !history_uuid) return false

    const docRef = doc(firestore, slug)
    console.log('[PREV] [addHistory]', { history_uuid, user_uuid, sets, slug })
    await setDoc(docRef, { history_uuid, sets, date })
    return true
  } catch (error) {
    logErrorToFirestore('[api] [addHistory]', error)
    console.error('[Error] [addHistory]', error)
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })
    return false
  }
}

export const getRecords = async (user_uuid: string): Promise<AddRecordResponse | null> => {
  const slug = `${main}/${user_uuid}/${records}`
  console.log('[Firestore Path]:', slug)
  try {
    if (!user_uuid) return null

    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const records: Array<{
        exercise_uuid: string
        goals_records: Array<HistoriesSets & { date: Date }>
      }> = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        if (data && data.exercise_uuid) {
          records.push({ exercise_uuid: data.exercise_uuid, goals_records: data.goals_records })
        }
      })
      console.log('[Response] [getRecords]', records)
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

export const getRecordByExerciseUuid = async ({
  user_uuid,
  exercise_uuid,
}: {
  user_uuid: string
  exercise_uuid: string
}): Promise<any> => {
  const docPath = `${main}/${user_uuid}/${records}/${exercise_uuid}`
  console.log('[Firestore Path]:', docPath)

  try {
    if (!user_uuid || !exercise_uuid) return null

    const docRef = doc(firestore, docPath)
    const docSnap = await getDoc(docRef)

    if (docSnap.exists()) {
      const data = docSnap.data()
      if (data && data.exercise_uuid) {
        const record = {
          exercise_uuid: data.exercise_uuid,
          goals_records: data.goals_records,
        }
        console.log('[Response] [getRecordByExerciseUuid]', record)

        return record
      } else {
        return null
      }
    } else {
      console.log('No such document!')
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getRecordByExerciseUuid]', error)
    console.error('[Error] [getRecordByExerciseUuid]', error)
    return null
  }
}

export const getRecordsByExerciseUuid = async (
  user_uuid: string,
  exercise_uuid: string
): Promise<AddRecordResponse | null> => {
  const slug = `${main}/${user_uuid}/${records}`
  console.log('[Firestore Path]:', slug)

  try {
    if (!user_uuid || !exercise_uuid) return null

    const collectionRef = collection(firestore, slug)

    // Crear la consulta para filtrar por exercise_uuid
    const q = query(collectionRef, where('exercise_uuid', '==', exercise_uuid))
    const snapshot = await getDocs(q)

    if (!snapshot.empty) {
      const records: Array<{
        exercise_uuid: string
        goals_records: Array<{ id: number; date: Date; hits: number; weight: number }>
      }> = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        if (data && data.exercise_uuid) {
          records.push({ exercise_uuid: data.exercise_uuid, goals_records: data.goals_records })
        }
      })

      return records
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getRecordsByExerciseUuid]', error)
    console.error('[Error] [getRecordsByExerciseUuid]', error)
    return null
  }
}

export const getTrainings = async (
  user_uuid: string,
  exercise_uuid: string
): Promise<Array<{ training_uuid: string }> | null> => {
  const slug = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}`
  console.log('[Firestore Path]:', slug)
  try {
    if (!user_uuid || !exercise_uuid) return null
    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const trainings: Array<{ training_uuid: string }> = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        if (data && data.training_uuid) {
          trainings.push({ training_uuid: data.training_uuid })
        }
      })
      return trainings
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getTrainings]', error)
    console.error('[Error] [getTrainings]', error)
    return null
  }
}

export const getHistories = async ({
  exercise_uuid,
  training_uuid,
  user_uuid,
}: {
  exercise_uuid: string
  training_uuid: string
  user_uuid: string
}): Promise<GetHistoriesResponse | null> => {
  const slug = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}/${histories}`
  console.log('[PREV] [getHistories]', { slug, exercise_uuid, training_uuid, user_uuid })
  try {
    if (!user_uuid || !exercise_uuid) return null

    const collectionRef = collection(firestore, slug)
    const snapshot = await getDocs(collectionRef)

    if (!snapshot.empty) {
      const histories: GetHistoriesResponse = []

      snapshot.forEach((doc) => {
        const data = doc.data()
        if (data && data.history_uuid) {
          histories.push(data as GetHistoriesData)
        }
      })

      console.log('[response] [getHistories]', histories)
      return histories
    } else {
      return null
    }
  } catch (error) {
    logErrorToFirestore('[getHistories]', error)
    console.error('[Error] [getHistories]', error)
    return null
  }
}
