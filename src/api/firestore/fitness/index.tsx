import { FilteredTrainingDayData, TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import { ref } from 'firebase/storage'
import { notify } from 'react-native-notificated'

const fitnessCollection = 'fitness'
const programsSubCollection = 'programs'
const histories = 'histories'
const weeks = 'weeks'
const trainingDays = 'days'

//Create
export const addProgramActive = async ({
  user_uuid,
  program_uuid,
  history_uuid,
  weeks_uuid,
  number_of_weeks,
  level,
  data,
}: {
  user_uuid: string
  program_uuid: string
  history_uuid: string
  weeks_uuid: string[]
  number_of_weeks: number
  level: number
  data: FilteredTrainingDayData[]
}): Promise<boolean> => {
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
        number_of_weeks:number_of_weeks,
        level: level
        // Add any other parameters you need here
      },
      { merge: true }
    )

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
      for (const trainingDay of weekData.trainingDays) {
        if (trainingDay.data && trainingDay.data.uuid) {
          const trainingDayUuid = trainingDay.data.uuid
          const trainingDayDocPath = `${weekDocPath}/${trainingDays}/${trainingDayUuid}`
          const trainingDayDocRef = doc(firestore, trainingDayDocPath)

          // Save the training day document
          await setDoc(trainingDayDocRef, trainingDay, { merge: true })
        }
      }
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

export interface GetProgramActiveReturn {
  is_active: boolean
  program_uuid: string
}

// GET active program
export const getProgramActive = async ({
  user_uuid,
}: {
  user_uuid: string
}): Promise<GetProgramActiveReturn | []> => {
  const programsCollectionPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}`

  try {
    console.log('[getProgramActive] Fetching active program data for', {
      user_uuid,
    })

    // Construct the histories collection path
    const programsCollectionRef = collection(firestore, programsCollectionPath)

    // Create a query to find histories where is_active is true
    const activeProgramQuery = query(programsCollectionRef, where('is_active', '==', true))

    // Execute the query
    const activeHistoriesSnapshot = await getDocs(activeProgramQuery)

    if (activeHistoriesSnapshot.empty) {
      console.log('No active history found.')
      return []
    }

    console.log('[getProgramActive] Active history found:', activeHistoriesSnapshot.docs[0].data())

    return activeHistoriesSnapshot.docs[0].data() as GetProgramActiveReturn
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
