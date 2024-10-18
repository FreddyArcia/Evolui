import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import {
  collection,
  collectionGroup,
  CollectionReference,
  doc,
  DocumentReference,
  getDoc,
  getDocs,
  query,
  QuerySnapshot,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { notify } from 'react-native-notificated'
import { GetProgramActiveReturn, ProgramData, ProgramHistory, WeekTrainingData } from './type'
import { HandleFirebaseSaveProps } from '@Evolui/screens/Fitness/libs/handleSave'
import { TrainingDayData } from '@Evolui/api/strapi/programs/type'
import addTrainings from './libs/addTrainings'

interface UpdateActiveProgramProps {
  user_uuid: string
  program_uuid: string
  data?: WeekTrainingData[]
}

const FITNESS_COLLECTION = 'fitness'
const PROGRAMS_SUBCOLLECTION = 'programs'
const TRAININGS_SUBCOLLECTION = 'trainings'

const getUserPath = (user_uuid: string): string => {
  return `${FITNESS_COLLECTION}/${user_uuid}`
}

const getProgramPath = (user_uuid: string, program_uuid: string): string => {
  return `${getUserPath(user_uuid)}/${PROGRAMS_SUBCOLLECTION}/${program_uuid}`
}

const getTrainingsPath = (user_uuid: string, program_uuid: string): string => {
  return `${getProgramPath(user_uuid, program_uuid)}/${TRAININGS_SUBCOLLECTION}`
}

// Document Reference Functions
const getProgramDocRef = (user_uuid: string, program_uuid: string): DocumentReference => {
  const programDocumentPath = getProgramPath(user_uuid, program_uuid)
  return doc(firestore, programDocumentPath)
}

const getTrainingsCollectionRef = (
  user_uuid: string,
  program_uuid: string
): CollectionReference => {
  const trainingsPath = getTrainingsPath(user_uuid, program_uuid)
  return collection(firestore, trainingsPath)
}

const getProgramsCollectionRef = (user_uuid: string): CollectionReference => {
  const programsPath = `${getUserPath(user_uuid)}/${PROGRAMS_SUBCOLLECTION}`
  return collection(firestore, programsPath)
}

//Create
export const addProgramActive = async ({
  user_uuid,
  program_uuid,
  number_of_weeks,
  trainings_uuid,
  level,
  data,
}: HandleFirebaseSaveProps): Promise<boolean> => {
  try {
    console.log('[addProgramActive] Starting process with:', {
      user_uuid,
      program_uuid,
      number_of_weeks,
      trainings_uuid,
      level,
      data,
    })

    // Start a batch to ensure atomicity
    const batch = writeBatch(firestore)

    // 1. Set the new program as active
    const programDocRef = getProgramDocRef(user_uuid, program_uuid)
    batch.set(
      programDocRef,
      {
        is_active: true,
        program_uuid: program_uuid,
        number_of_weeks: number_of_weeks,
        level: level,
        created_at: Timestamp.now(),
      },
      { merge: true }
    )

    // 2. Add trainings
    const trainingsCollectionRef = getTrainingsCollectionRef(user_uuid, program_uuid)

    addTrainings(trainingsCollectionRef, trainings_uuid, data, batch)

    // Commit the batch
    await batch.commit()

    console.log(
      '[addProgramActive] Program and trainings added successfully with is_active flag set to true.'
    )
    return true
  } catch (error) {
    logErrorToFirestore('[addProgramActiveWithTransaction]', error)
    console.error('[Error] [addProgramActiveWithTransaction]', error)
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })
    return false
  }
}

/*
export const getProgramActive = async ({
  user_uuid,
}: {
  user_uuid: string
}): Promise<GetProgramActiveReturn | []> => {
  // Construct the path to the programs collection for the user
  const programsCollectionPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}`

  try {
    console.log('[getProgramActive] Fetching active program data for', { user_uuid })

    // Reference to the programs collection
    const programsCollectionRef = collection(firestore, programsCollectionPath)

    // Query to find the active program
    const activeProgramQuery = query(programsCollectionRef, where('is_active', '==', true))

    // Execute the query to get active programs
    const activeProgramsSnapshot = await getDocs(activeProgramQuery)

    if (activeProgramsSnapshot.empty) {
      console.log('No active program found.')
      return []
    }

    // Assuming only one active program exists
    const activeProgramDoc = activeProgramsSnapshot.docs[0]
    const activeProgramData = activeProgramDoc.data() as ProgramData
    console.log('[getProgramActive] Active program found:', activeProgramData)

    // Construct the path to the histories subcollection within the active program
    const historiesCollectionPath = `${programsCollectionPath}/${activeProgramDoc.id}/${histories}`

    const historiesCollectionRef = collection(firestore, historiesCollectionPath)

    // Query to get all histories related to the active program
    const historiesSnapshot = await getDocs(historiesCollectionRef)

    // If no histories found, return program data with empty histories
    if (historiesSnapshot.empty) {
      console.log('No histories found for the active program.')
      return {
        programData: activeProgramData,
        histories: {} as ProgramHistory, // Casting to avoid TypeScript error
      }
    }

    // Since there's only one active program and only one history, fetch the first history
    const historyDoc = historiesSnapshot.docs[0]
    console.log('Processing History Document:', historyDoc.id)

    const historyData = historyDoc.data() as ProgramHistory
    historyData.id = historyDoc.id

    // Initialize weeks array
    historyData.weeks = []

    // Construct the path to the weeks subcollection within the history
    const weeksCollectionPath = `${historiesCollectionPath}/${historyDoc.id}/${weeks}`
    const weeksCollectionRef = collection(firestore, weeksCollectionPath)

    // Fetch weeks
    const weeksSnapshot = await getDocs(weeksCollectionRef)

    if (!weeksSnapshot.empty) {
      // Iterate through each week document
      for (const weekDoc of weeksSnapshot.docs) {
        const weekData = weekDoc.data() as WeekTrainingData
        weekData.id = weekDoc.id
        weekData.days = []

        // Construct the path to the days subcollection within the week
        const daysCollectionPath = `${weeksCollectionPath}/${weekDoc.id}/${trainings}`
        const daysCollectionRef = collection(firestore, daysCollectionPath)

        // Fetch training days
        const daysSnapshot = await getDocs(daysCollectionRef)

        if (!daysSnapshot.empty) {
          // Iterate through each training day document
          for (const dayDoc of daysSnapshot.docs) {
            const dayData = dayDoc.data() as TrainingDayData
            weekData.days.push(dayData)
          }
        } else {
          console.log(`No training days found for Week ${weekDoc.id}.`)
        }

        // Add the week to the history's weeks array
        historyData.weeks.push(weekData)
      }
    } else {
      console.log(`No weeks found for History ${historyDoc.id}.`)
    }

    console.log('[getProgramActive] Complete History Data:', historyData)

    // Return both program data and the single history object
    return {
      programData: activeProgramData,
      histories: historyData,
    }
  } catch (error) {
    // Handle errors appropriately
    logErrorToFirestore('[api] [getProgramActive]', error) // Ensure this function is defined
    console.error('[Error] [getProgramActive]', error)

    // Optionally notify the user
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })

    return []
  }
}

//Get program by UUID
export const getProgramByUUID = async ({
  user_uuid,
  program_uuid,
}: {
  user_uuid: string
  program_uuid: string
}): Promise<GetProgramActiveReturn | []> => {
  // Construct the path to the programs collection for the user
  const programsCollectionPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}`

  try {
    console.log('[getProgramByUUID] Fetching program data for', { user_uuid, program_uuid })

    // Reference to the specific program document
    const programDocRef = doc(firestore, programsCollectionPath, program_uuid)

    // Fetch the program document
    const programDoc = await getDoc(programDocRef)

    if (!programDoc.exists()) {
      console.log('Program not found.')
      return []
    }

    const programData = programDoc.data() as ProgramData
    console.log('[getProgramByUUID] Program found:', programData)

    // Construct the path to the histories subcollection within the program
    const historiesCollectionPath = `${programsCollectionPath}/${programDoc.id}/${histories}`

    const historiesCollectionRef = collection(firestore, historiesCollectionPath)

    // Query to get all histories related to the program
    const historiesSnapshot = await getDocs(historiesCollectionRef)

    // If no histories found, return program data with empty histories
    if (historiesSnapshot.empty) {
      console.log('No histories found for the program.')
      return {
        programData: programData,
        histories: {} as ProgramHistory, // Casting to avoid TypeScript error
      }
    }

    // Since there's only one history, fetch the first history
    const historyDoc = historiesSnapshot.docs[0]
    console.log('Processing History Document:', historyDoc.id)

    const historyData = historyDoc.data() as ProgramHistory
    historyData.id = historyDoc.id

    // Initialize weeks array
    historyData.weeks = []

    // Construct the path to the weeks subcollection within the history
    const weeksCollectionPath = `${historiesCollectionPath}/${historyDoc.id}/${weeks}`
    const weeksCollectionRef = collection(firestore, weeksCollectionPath)

    // Fetch weeks
    const weeksSnapshot = await getDocs(weeksCollectionRef)

    if (!weeksSnapshot.empty) {
      // Iterate through each week document
      for (const weekDoc of weeksSnapshot.docs) {
        const weekData = weekDoc.data() as WeekTrainingData
        weekData.id = weekDoc.id
        weekData.days = []

        // Construct the path to the days subcollection within the week
        const daysCollectionPath = `${weeksCollectionPath}/${weekDoc.id}/${trainings}`
        const daysCollectionRef = collection(firestore, daysCollectionPath)

        // Fetch training days
        const daysSnapshot = await getDocs(daysCollectionRef)

        if (!daysSnapshot.empty) {
          // Iterate through each training day document
          for (const dayDoc of daysSnapshot.docs) {
            const dayData = dayDoc.data() as TrainingDayData
            weekData.days.push(dayData)
          }
        } else {
          console.log(`No training days found for Week ${weekDoc.id}.`)
        }

        // Add the week to the history's weeks array
        historyData.weeks.push(weekData)
      }
    } else {
      console.log(`No weeks found for History ${historyDoc.id}.`)
    }

    console.log('[getProgramByUUID] Complete History Data:', historyData)

    // Return both program data and the single history object
    return {
      programData: programData,
      histories: historyData,
    }
  } catch (error) {
    // Handle errors appropriately
    logErrorToFirestore('[api] [getProgramByUUID]', error) // Ensure this function is defined
    console.error('[Error] [getProgramByUUID]', error)

    // Optionally notify the user
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })

    return []
  }
}

//Update is_active
export const updateIsActiveProgram = async ({
  user_uuid,
  program_uuid,
}: {
  user_uuid: string
  program_uuid: string
}): Promise<boolean> => {
  // Construct the path to the specific program document
  const programDocumentPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}`
  const programDocRef = doc(firestore, programDocumentPath)

  try {
    console.log('[PREV] [deactivateProgram]', {
      user_uuid,
      program_uuid,
      programDocumentPath,
    })

    // Update the is_active field to false
    await updateDoc(programDocRef, {
      is_active: false,
    })

    console.log(`Program with UUID ${program_uuid} has been deactivated.`)
    return true
  } catch (error) {
    logErrorToFirestore('[api] [deactivateProgram]', error)
    console.error('[Error] [deactivateProgram]', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: `Failed to deactivate program: ${String(error)}`,
      },
    })

    return false
  }
}

//Update data in active program
export const updateActiveProgram = async ({
  user_uuid,
  program_uuid,
  data,
}: UpdateActiveProgramProps): Promise<boolean> => {
  if (!data || data.length === 0) {
    console.warn('No data provided for update.')
    return false
  }

  try {
    // Step 1: Fetch the active program
    const programsCollectionPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}`
    const programsCollectionRef = collection(firestore, programsCollectionPath)
    const activeProgramQuerySnapshot = await getDocs(
      query(
        programsCollectionRef,
        where('is_active', '==', true),
        where('program_uuid', '==', program_uuid)
      )
    )

    if (activeProgramQuerySnapshot.empty) {
      throw new Error('Active program not found for the given user and program UUID.')
    }

    const activeProgramDoc = activeProgramQuerySnapshot.docs[0]
    const activeProgramData = activeProgramDoc.data()

    // Step 2: Retrieve the history_uuid
    const historyCollectionPath = `${programsCollectionPath}/${activeProgramDoc.id}/${histories}`
    const historiesCollectionRef = collection(firestore, historyCollectionPath)
    const historiesSnapshot = await getDocs(historiesCollectionRef)

    if (historiesSnapshot.empty) {
      throw new Error('No history found for the active program.')
    }

    const historyDoc = historiesSnapshot.docs[0]
    const historyData = historyDoc.data()

    // Step 3: Prepare batch updates
    const batch = writeBatch(firestore)

    for (const weekTraining of data) {
      const { id: week_uuid, days } = weekTraining

      if (!week_uuid) {
        console.warn('Week UUID is missing. Skipping this week.')
        continue
      }

      for (const trainingDay of days) {
        if (!trainingDay.data) {
          continue
        }

        const { customTraining_uuid, date, notification, is_done } = trainingDay.data

        if (!customTraining_uuid) {
          console.warn('Custom Training UUID is missing. Skipping this training day.')
          continue
        }

        // Construct the training document path using customTraining_uuid
        const trainingDocPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}/${histories}/${historyDoc.id}/${weeks}/${week_uuid}/${trainings}/${customTraining_uuid}`
        const trainingDocRef = doc(firestore, trainingDocPath)

        // Prepare the fields to update using dot notation for nested fields
        const updateFields: Partial<{
          'data.date': string
          'data.notification': string
          'data.is_done': boolean
        }> = {}

        if (date !== undefined) updateFields['data.date'] = date
        if (notification !== undefined) updateFields['data.notification'] = notification
        if (is_done !== undefined) updateFields['data.is_done'] = is_done

        if (Object.keys(updateFields).length > 0) {
          batch.update(trainingDocRef, updateFields)
          console.log(`[updateActiveProgram] Prepared update for: ${trainingDocPath}`, updateFields)
        }
      }
    }

    // Step 4: Commit the batch
    await batch.commit()
    console.log('Successfully updated the active program.')
    return true
  } catch (error) {
    logErrorToFirestore('[api] [updateActiveProgram]', error)
    console.error('[Error] [updateActiveProgram]', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: `Failed to update the active program: ${String(error)}`,
      },
    })

    return false
  }
}*/
