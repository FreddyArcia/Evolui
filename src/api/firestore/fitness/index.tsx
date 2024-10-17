import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import {
  collection,
  collectionGroup,
  doc,
  getDoc,
  getDocs,
  query,
  QuerySnapshot,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { notify } from 'react-native-notificated'
import { GetProgramActiveReturn, ProgramData, ProgramHistory, WeekTrainingData } from './type'
import { HandleFirebaseSaveProps } from '@Evolui/screens/Fitness/libs/handleSave'
import { TrainingDayData } from '@Evolui/api/strapi/programs/type'

interface UpdateActiveProgramProps {
  user_uuid: string
  program_uuid: string
  data?: WeekTrainingData[]
}

const fitnessCollection = 'fitness'
const programsSubCollection = 'programs'
const histories = 'histories'
const weeks = 'weeks'
const trainings = 'trainings'

//Create
export const addProgramActive = async ({
  user_uuid,
  program_uuid,
  history_uuid,
  weeks_uuid,
  number_of_weeks,
  customTraining_uuid,
  level,
  data,
}: HandleFirebaseSaveProps): Promise<boolean> => {
  const documentPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}/${histories}/${history_uuid}`

  // Path to the program document
  const programDocumentPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}`
  const programDocRef = doc(firestore, programDocumentPath)

  try {
    console.log('[PREV] [addProgramActive]', {
      user_uuid,
      program_uuid,
      history_uuid,
      weeks_uuid,
      customTraining_uuid,
      documentPath,
      programDocumentPath,
    })

    if (weeks_uuid.length !== data.length) {
      throw new Error('week_uuid and data arrays must have the same length')
    }

    // **Save the history document with the desired parameters**
    await setDoc(
      programDocRef,
      {
        is_active: true,
        program_uuid: program_uuid,
        number_of_weeks: number_of_weeks,
        level: level,
        // Add any other parameters you need here
      },
      { merge: true }
    )

    // **Create the history document explicitly**
    await setDoc(
      doc(firestore, documentPath), // histories/{history_uuid}
      {
        history_uuid: history_uuid, // Optional fields
      },
      { merge: true }
    )

    // Initialize an index to track the current position in customTraining_uuid
    let trainingUuidIndex = 0

    // Loop over each week in the data array
    for (let i = 0; i < data.length; i++) {
      const weekData = data[i]
      const currentWeekUuid = weeks_uuid[i]

      // Construct the document path for the week using the provided UUID
      const weekDocPath = `${documentPath}/${weeks}/${currentWeekUuid}`
      const weekDocRef = doc(firestore, weekDocPath)

      // **Save the week document without the parameters**
      await setDoc(weekDocRef, { week: weekData.week }, { merge: true })

      // Now, iterate over each training day in the week
      for (let j = 0; j < weekData.trainingDays.length; j++) {
        const trainingDay = weekData.trainingDays[j]

        if (!trainingDay.data) {
          continue
        }

        // Ensure that there's a corresponding customTraining_uuid
        if (trainingUuidIndex >= customTraining_uuid.length) {
          throw new Error(
            `Insufficient customTraining_uuid provided for training day ${j + 1} in week ${i + 1}`
          )
        }

        const trainingDayUuid = customTraining_uuid[trainingUuidIndex]
        trainingUuidIndex += 1

        // Construct the document path for the training day using the customTraining_uuid
        const trainingDayDocPath = `${weekDocPath}/${trainings}/${trainingDayUuid}`
        const trainingDayDocRef = doc(firestore, trainingDayDocPath)

        // **Save the training day document using customTraining_uuid**
        await setDoc(
          trainingDayDocRef,
          {
            ...trainingDay,
            data: {
              ...trainingDay.data,
              customTraining_uuid: trainingDayUuid, // Assign the UUID here
            },
            // Add any other fields if necessary
          },
          { merge: true }
        )
      }
    }

    // Ensure that all customTraining_uuid have been used
    if (trainingUuidIndex !== customTraining_uuid.length) {
      throw new Error('Mismatch between customTraining_uuid provided and training days processed')
    }

    return true
  } catch (error) {
    logErrorToFirestore('[api] [addProgramActive]', error)
    console.error('[Error] [addProgramActive]', error)

    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })

    return false
  }
}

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
}
