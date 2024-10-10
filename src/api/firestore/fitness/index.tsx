import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type'
import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { doc, setDoc } from 'firebase/firestore'
import { ref } from 'firebase/storage'
import { notify } from 'react-native-notificated'

const fitnessCollection = 'fitness'
const programsSubCollection = 'programs'
const histories = 'histories'
const weeks = 'weeks'

//Create
export const addProgramActive = async ({
  user_uuid,
  program_uuid,
  history_uuid,
  week_uuid,
  data,
}: {
  user_uuid: string
  program_uuid: string
  history_uuid: string
  week_uuid: string[]
  data: FilteredTrainingDayData[]
}): Promise<boolean> => {
  const documentPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}/${histories}/${history_uuid}/${weeks}/`

  try {
    const docRef = doc(firestore, documentPath)
    console.log('[PREV] [addProgramActive]', {
      user_uuid,
      program_uuid,
      history_uuid,
      week_uuid,
      documentPath,
    })

    if (week_uuid.length !== data.length) {
      throw new Error('week_uuid and data arrays must have the same length')
    }

    // Loop over each week in the data array
    for (let i = 0; i < data.length; i++) {
        const weekData = data[i]
        const currentWeekUuid = week_uuid[i]
  
        // Construct the document path for the week using the provided UUID
        const weekDocPath = `${documentPath}/${currentWeekUuid}`
        const weekDocRef = doc(firestore, weekDocPath)
  
        // Save the week document (you can include additional week data if needed)
        await setDoc(weekDocRef, { week: weekData.week })
  
        // Now, iterate over each training day in the week
        for (const trainingDay of weekData.trainingDays) {
          if (trainingDay.data && trainingDay.data.uuid) {
            const trainingDayUuid = trainingDay.data.uuid
            //const trainingDayDocPath = `${weekDocPath}/${trainingDaysCollection}/${trainingDayUuid}`
            //const trainingDayDocRef = doc(firestore, trainingDayDocPath)
  
            // Save the training day document
            //await setDoc(trainingDayDocRef, trainingDay)
          } else {
            throw new Error('Each training day must have a data.uuid property')
          }
        }
      }
  
      return true
    

    await setDoc(docRef, data)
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
