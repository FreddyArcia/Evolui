import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import {
  collection,
  collectionGroup,
  CollectionReference,
  doc,
  DocumentData,
  DocumentReference,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QuerySnapshot,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  WriteBatch,
  writeBatch,
} from 'firebase/firestore'
import { notify } from 'react-native-notificated'
import { GetProgramActiveReturn, ProgramData, ProgramTrainingData, WeekTrainingData } from './type'
import { HandleFirebaseSaveProps } from '@Evolui/screens/Fitness/libs/handleSave'
import { TrainingDayData } from '@Evolui/api/strapi/programs/type'
import addProgramTrainings from './libs/addProgramTrainings'
import { getTrainingsDetails } from './libs/getTrainingsDetails'
import { filterTrainings } from './libs/filterTrainings'
import { TrainingData } from '@Evolui/api/training/type'
import { validateUpdateData } from './libs/validateUpdateData'
import { fetchActiveProgram } from './libs/fetchActiveProgram'
import { fetchLatestCreatedAt } from './libs/fetchLatestCreatedAt'
import { fetchTrainingsWithinRange } from './libs/fetchTrainingsWithinRange'
import { updateTrainingsBatch } from './libs/updateTrainingsBatch'
import {
  getIsolatedTrainingsCollectionRef,
  getProgramDocRef,
  getProgramsCollectionRef,
  getTrainingsCollectionRef,
} from './libs/pathBuilder'
import { mapTrainings } from './libs/mapTrainings'
import { NotificationData } from '@Evolui/screens/Fitness/type'

interface ActiveProgramProps {
  user_uuid: string
  program_uuid: string
  data?: ProgramTrainingData[]
  notifications_paths?: string[]
}

//CREATE ACTIVE PROGRAM
export const addProgramActive = async ({
  user_uuid,
  program_uuid,
  number_of_weeks,
  trainings_uuid,
  level,
  data,
  notification_paths,
}: HandleFirebaseSaveProps): Promise<boolean> => {
  try {
    console.log('[addProgramActive] Starting process with:', {
      user_uuid,
      program_uuid,
      number_of_weeks,
      trainings_uuid,
      level,
      data,
      notification_paths,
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

    // 2. Prepare notification_paths as (string | null)[]
    const effectiveNotificationPaths: (string | null)[] = trainings_uuid.map((_, index) => {
      return notification_paths && notification_paths[index] ? notification_paths[index] : null
    })

    // 3. Add trainings with optional notification references
    const trainingsCollectionRef = getTrainingsCollectionRef(user_uuid, program_uuid)
    addProgramTrainings(
      trainingsCollectionRef,
      trainings_uuid,
      data,
      effectiveNotificationPaths,
      batch
    )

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

//GET ACTIVE PROGRAM
export const getProgramActive = async ({
  user_uuid,
}: {
  user_uuid: string
}): Promise<GetProgramActiveReturn | []> => {
  try {
    // 1. Fetch the active program by querying 'is_active' == true
    const programsCollectionRef = getProgramsCollectionRef(user_uuid)

    const activeProgramQuery = query(programsCollectionRef, where('is_active', '==', true))

    const activeProgramsSnapshot: QuerySnapshot<DocumentData> = await getDocs(activeProgramQuery)

    if (activeProgramsSnapshot.empty) {
      console.log('[getProgramActive] No active program found for user:', user_uuid)
      return []
    }

    // Assuming only one active program exists
    const activeProgramDoc = activeProgramsSnapshot.docs[0]
    const activeProgramData = activeProgramDoc.data() as ProgramData

    console.log('[getProgramActive] Active program found:', activeProgramData)

    // 2. Fetch the latest 'created_at' timestamp using helper function
    const latestCreatedAt = await fetchLatestCreatedAt(user_uuid, activeProgramDoc.id)

    if (!latestCreatedAt) {
      console.error('[getProgramActive] No trainings found for the active program.')
      return {
        programData: activeProgramData,
        activeTrainings: [],
      }
    }

    // 3. Fetch trainings within the latest 'created_at' range using helper function
    const trainingsWithLatestSnapshot = await fetchTrainingsWithinRange(
      user_uuid,
      activeProgramDoc.id,
      latestCreatedAt
    )

    if (trainingsWithLatestSnapshot.empty) {
      console.error('[getProgramActive] No trainings found within the latest created_at range.')
      return {
        programData: activeProgramData,
        activeTrainings: [],
      }
    }

    // 4. Map trainings to the desired format
    const activeTrainings: ProgramTrainingData[] = await mapTrainings(trainingsWithLatestSnapshot)

    // 5. Return all relevant data
    return {
      programData: activeProgramData,
      activeTrainings: activeTrainings,
    }
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[getProgramActive]', error)
    console.error('[Error] [getProgramActive]', error)
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })
    return []
  }
}

//UPDATE IS_ACTIVE
export const updateIsActiveProgram = async ({
  user_uuid,
  program_uuid,
}: {
  user_uuid: string
  program_uuid: string
}): Promise<boolean> => {
  // Construct the path to the specific program document
  const programDocRef = getProgramDocRef(user_uuid, program_uuid)

  try {
    console.log('[PREV] [deactivateProgram]', {
      user_uuid,
      program_uuid,
      programDocumentPath: programDocRef.path,
    })

    // Update the is_active field to false
    await updateDoc(programDocRef, {
      is_active: false,
    })

    console.log(`Program with UUID ${program_uuid} has been deactivated.`)
    return true
  } catch (error) {
    await logErrorToFirestore('[api] [deactivateProgram]', error)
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

//UPDATE DATA IN ACTIVE PROGRAM
export const updateActiveProgram = async ({
  user_uuid,
  program_uuid,
  data,
  notifications_paths,
}: ActiveProgramProps): Promise<boolean> => {
  if (!data || data.length === 0) {
    console.warn('No data provided for update.')
    return false
  }
  // 1. Validate the update data
  if (!validateUpdateData(data)) {
    return false
  }

  try {
    // 2. Fetch the active program (this function should fetch both the document and data)
    const activeProgramResult = await fetchActiveProgram(user_uuid, program_uuid)

    if (!activeProgramResult) {
      console.error(
        '[updateActiveProgram] No active program found for user:',
        user_uuid,
        'with program_uuid:',
        program_uuid
      )
      return false
    }

    const { doc: activeProgramDoc, data: activeProgramData } = activeProgramResult

    // 3. Ensure the activeProgramDoc exists
    if (!activeProgramDoc) {
      console.error('[updateActiveProgram] Active program document is undefined.')
      return false
    }

    // 4. Fetch the latest created_at timestamp
    const latestCreatedAt = await fetchLatestCreatedAt(user_uuid, activeProgramDoc.id)

    if (!latestCreatedAt) {
      return false
    }

    // 5. Fetch trainings within the latest created_at range
    const trainingsWithLatestSnapshot = await fetchTrainingsWithinRange(
      user_uuid,
      activeProgramDoc.id,
      latestCreatedAt
    )

    if (trainingsWithLatestSnapshot.empty) {
      console.error('[updateActiveProgram] No trainings found within the latest created_at range.')
      return false
    }

    // 6. Prepare and apply batch updates
    const batch: WriteBatch = writeBatch(firestore)
    updateTrainingsBatch(trainingsWithLatestSnapshot, data, batch, notifications_paths)

    // 7. Commit the batch
    await batch.commit()

    console.log('[updateActiveProgram] Successfully updated trainings.')
    return true
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[updateActiveProgram]', error)
    console.error('[Error] [updateActiveProgram]', error)
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })
    return false
  }
}

//DELETE TRAINING WHERE`is_done` IS UNDEFINED OR FALSE
export const deleteTrainingsNotPerformed = async ({
  user_uuid,
  program_uuid,
}: ActiveProgramProps): Promise<boolean> => {
  try {
    // 1. Fetch the active program
    const activeProgramResult = await fetchActiveProgram(user_uuid, program_uuid)

    if (!activeProgramResult) {
      console.log(
        '[deleteTrainingsNotPerformed] No active program found for user:',
        user_uuid,
        'with program_uuid:',
        program_uuid
      )
      return false
    }

    const { doc: activeProgramDoc, data: activeProgramData } = activeProgramResult

    // 2. Ensure the activeProgramDoc exists
    if (!activeProgramDoc) {
      console.error('[deleteTrainingsNotPerformed] Active program document is undefined.')
      return false
    }

    // 3. Fetch the latest created_at timestamp
    const latestCreatedAt = await fetchLatestCreatedAt(user_uuid, activeProgramDoc.id)

    if (!latestCreatedAt) {
      return false
    }

    // 4. Fetch trainings within the latest created_at range
    const trainingsWithLatestSnapshot = await fetchTrainingsWithinRange(
      user_uuid,
      activeProgramDoc.id,
      latestCreatedAt
    )

    if (trainingsWithLatestSnapshot.empty) {
      console.error('[updateActiveProgram] No trainings found within the latest created_at range.')
      return false
    }

    // 5. Initialize a Firestore batch for atomic deletion
    const batch = writeBatch(firestore)

    let deletionsCount = 0

    // 6. Iterate through each training document
    trainingsWithLatestSnapshot.docs.forEach((doc) => {
      const trainingData = doc.data() as DocumentData

      // Assuming 'is_done' is a field within the training document
      const isDone = trainingData.data.is_done

      // Check if 'is_done' is undefined or false
      if (isDone !== true) {
        // Reference to the document to be deleted
        const trainingDocRef: DocumentReference = doc.ref

        // Queue the deletion in the batch
        batch.delete(trainingDocRef)

        deletionsCount += 1
      }
    })

    if (deletionsCount === 0) {
      console.log(
        '[deleteTrainingsNotPerformed] No trainings to delete. All trainings are marked as done.'
      )
      return true
    }

    // 7. Commit the batch deletion
    await batch.commit()

    console.log(
      `[deleteTrainingsNotPerformed] Successfully deleted ${deletionsCount} training(s) where is_done is undefined or false.`
    )

    return true
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[deleteTrainingsNotPerformed]', error)
    console.error('[Error] [deleteTrainingsNotPerformed]', error)
    notify('info', {
      params: {
        title: 'ERROR',
        description: String(error),
      },
    })
    return false
  }
}

//CREATE ISOLATED TRAINING SCHEDULE
export const addIsolatedTrainingsSchedule = async (
  user_uuid: string,
  trainings_uuid: string[],
  data: TrainingDayData[],
  notification_paths?: (string | null)[]
) => {
  try {
    console.log('[addIsolatedTrainingsSchedule] Starting process with:', {
      user_uuid,
      trainings_uuid,
      data,
      notification_paths,
    })

    const isolatedTrainingsCollection = collection(
      firestore,
      'fitness',
      user_uuid,
      'isolated_trainings'
    )

    // Initialize batch with Firestore instance
    const batch = writeBatch(firestore)

    trainings_uuid.forEach((training_uuid, index) => {
      // Reference to the specific training document
      const trainingDocRef = doc(isolatedTrainingsCollection, training_uuid)

      // Prepare training data with timestamps
      const trainingData = {
        ...data[index],
        created_at: Timestamp.now(),
      }

      // Add set operation to the batch
      batch.set(trainingDocRef, trainingData)

      // Handle notification paths if provided
      if (notification_paths && notification_paths[index]) {
        const notificationPath = notification_paths[index]
        if (notificationPath) {
          const notificationRef = doc(firestore, notificationPath)
          batch.update(notificationRef, {
            last_training: training_uuid,
            updated_at: Timestamp.now(),
          })
        }
      }
    })

    // Commit the batch
    await batch.commit()

    console.log('[addIsolatedTrainingsSchedule] Successfully added isolated trainings.')

    // Optional: Notify the user of success
    notify('success', {
      params: {
        title: 'Success',
        description: 'Isolated trainings schedule added successfully.',
      },
    })

    return true
  } catch (error) {
    // Handle errors appropriately
    await logErrorToFirestore('[addIsolatedTrainingsSchedule]', error)
    console.error('[Error] [addIsolatedTrainingsSchedule]', error)
    notify('error', {
      params: {
        title: 'Error',
        description: `Failed to add isolated trainings: ${String(error)}`,
      },
    })
    return false
  }
}

//DELETE ISOLATED TRAININGS WHERE IS_DONE != TRUE
export const deleteIsolatedTraining = async (
  user_uuid: string,
  training_uuid: string
): Promise<boolean> => {
  try {
    console.log('[deleteIsolatedTraining] Starting process with:', {
      user_uuid,
      training_uuid,
    })

    // Reference to the 'isolated_trainings' subcollection for the user
    const isolatedTrainingsCollection = collection(
      firestore,
      'fitness',
      user_uuid,
      'isolated_trainings'
    )

    // Create a query where 'training_uuid' equals the provided training_uuid
    // and 'is_done' is not equal to true
    const trainingsQuery = query(
      isolatedTrainingsCollection,
      where('training_uuid', '==', training_uuid),
      where('is_done', '!=', true)
    )

    // Execute the query
    const querySnapshot = await getDocs(trainingsQuery)

    if (querySnapshot.empty) {
      console.log('[deleteIsolatedTraining] No matching documents found or is_done is true.')
      // Optionally notify that no deletion was needed
      notify('info', {
        params: {
          title: 'No Action Needed',
          description: 'No pending training found to delete.',
        },
      })
      return true // Considered successful as there's nothing to delete
    }

    // Initialize a batch for atomic operations using writeBatch
    const batch: WriteBatch = writeBatch(firestore)

    // Iterate through the matching documents and add delete operations to the batch
    querySnapshot.forEach((docSnapshot) => {
      batch.delete(docSnapshot.ref)
      console.log(`[deleteIsolatedTraining] Queued deletion for document ID: ${docSnapshot.id}`)
    })

    // Commit the batch
    await batch.commit()

    console.log(`[deleteIsolatedTraining] Successfully deleted ${querySnapshot.size} training(s).`)

    // Notify the user of successful deletion
    notify('success', {
      params: {
        title: 'Deletion Successful',
        description: `Successfully deleted ${querySnapshot.size} training(s).`,
      },
    })

    return true
  } catch (error: any) {
    // Explicitly typing error as any
    // Handle specific Firestore errors
    if (error.code === 'failed-precondition' && error.message.includes('index')) {
      console.error('[Error] [deleteIsolatedTraining] Missing index:', error)
      notify('error', {
        params: {
          title: 'Deletion Failed',
          description: `A necessary index is missing. Please create the required Firestore index using the provided link.`,
        },
      })
    } else {
      // Handle other errors
      await logErrorToFirestore('[deleteIsolatedTrainingsSchedule]', error)
      console.error('[Error] [deleteIsolatedTrainingsSchedule]', error)
      notify('error', {
        params: {
          title: 'Deletion Failed',
          description: `Failed to delete training: ${String(error)}`,
        },
      })
    }

    return false
  }
}
