import { firestore } from "@Evolui/firebase/config"
import { collection, CollectionReference, doc, DocumentReference } from "firebase/firestore"

const FITNESS_COLLECTION = 'fitness'
const PROGRAMS_SUBCOLLECTION = 'programs'
const TRAININGS_SUBCOLLECTION = 'trainings'
const NOTIFICATION_SUBCOLLECTION = 'notifications'
const ISOLATED_TRAININGS_SUBCOLLENCTION = 'isolated_trainings'

export const getUserPath = (user_uuid: string): string => {
  return `${FITNESS_COLLECTION}/${user_uuid}`
}

export const getProgramPath = (user_uuid: string, program_uuid: string): string => {
  return `${getUserPath(user_uuid)}/${PROGRAMS_SUBCOLLECTION}/${program_uuid}`
}

export const getTrainingsPath = (user_uuid: string, program_uuid: string): string => {
  return `${getProgramPath(user_uuid, program_uuid)}/${TRAININGS_SUBCOLLECTION}`
}

// Document Reference Functions
export const getProgramDocRef = (user_uuid: string, program_uuid: string): DocumentReference => {
  const programDocumentPath = getProgramPath(user_uuid, program_uuid)
  return doc(firestore, programDocumentPath)
}

export const getTrainingsCollectionRef = (
  user_uuid: string,
  program_uuid: string
): CollectionReference => {
  const trainingsPath = getTrainingsPath(user_uuid, program_uuid)
  return collection(firestore, trainingsPath)
}

export const getProgramsCollectionRef = (user_uuid: string): CollectionReference => {
  const programsPath = `${getUserPath(user_uuid)}/${PROGRAMS_SUBCOLLECTION}`
  return collection(firestore, programsPath)
}

export const getNotificationsCollectionRef = (user_uuid: string): CollectionReference => {
  const notificationsPath = `${getUserPath(user_uuid)}/${NOTIFICATION_SUBCOLLECTION}`
  return collection(firestore, notificationsPath)
}

export const getIsolatedTrainingsCollectionRef = (user_uuid: string): CollectionReference => {
  const isolatedTrainingsPath = `${getUserPath(user_uuid)}/${ISOLATED_TRAININGS_SUBCOLLENCTION}`
  return collection(firestore, isolatedTrainingsPath)
}