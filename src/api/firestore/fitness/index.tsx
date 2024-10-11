import { FilteredTrainingDayData, TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { collection, doc, getDocs, setDoc } from 'firebase/firestore'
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
  data,
}: {
  user_uuid: string
  program_uuid: string
  history_uuid: string
  weeks_uuid: string[]
  data: FilteredTrainingDayData[]
}): Promise<boolean> => {
  const documentPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}/${histories}/${history_uuid}`

  try {
    console.log('[PREV] [addProgramActive]', {
      user_uuid,
      program_uuid,
      history_uuid,
      weeks_uuid,
      documentPath,
    })

    if (weeks_uuid.length !== data.length) {
        throw new Error('week_uuid and data arrays must have the same length');
      }
    
      // **Save the history document with the desired parameters**
      const historyDocRef = doc(firestore, documentPath);
      await setDoc(historyDocRef, {
        is_active: true,
        program_uuid: program_uuid,
        // Add any other parameters you need here
      });
    
      // Loop over each week in the data array
      for (let i = 0; i < data.length; i++) {
        const weekData = data[i];
        const currentWeekUuid = weeks_uuid[i];
    
        // Construct the document path for the week using the provided UUID
        const weekDocPath = `${documentPath}/${weeks}/${currentWeekUuid}`;
        const weekDocRef = doc(firestore, weekDocPath);
    
        // **Save the week document without the parameters**
        await setDoc(weekDocRef, { week: weekData.week });
    
        // Now, iterate over each training day in the week
        for (const trainingDay of weekData.trainingDays) {
          if (trainingDay.data && trainingDay.data.uuid) {
            const trainingDayUuid = trainingDay.data.uuid;
            const trainingDayDocPath = `${weekDocPath}/${trainingDays}/${trainingDayUuid}`;
            const trainingDayDocRef = doc(firestore, trainingDayDocPath);
    
            // Save the training day document
            await setDoc(trainingDayDocRef, trainingDay);
          }
        }
      }
    
      return true;
    } catch (error) {
      logErrorToFirestore('[api] [addProgramActive]', error);
      console.error('[Error] [addProgramActive]', error);
    
      notify('info', {
        params: {
          title: 'ERROR',
          description: String(error),
        },
      });
    
      return false;
  }
}

export const getProgramActive = async ({
    user_uuid,
    program_uuid,
    history_uuid,
  }: {
    user_uuid: string
    program_uuid: string
    history_uuid: string
  }): Promise<FilteredTrainingDayData[]> => {
    try {
      console.log('[PREV] [getProgramActive]', {
        user_uuid,
        program_uuid,
        history_uuid,
      })
  
      // Construct the weeks collection path
      const weeksCollectionPath = `${fitnessCollection}/${user_uuid}/${programsSubCollection}/${program_uuid}/${histories}/${history_uuid}/${weeks}`
      const weeksCollectionRef = collection(firestore, weeksCollectionPath)
  
      // Get all week documents
      const weeksSnapshot = await getDocs(weeksCollectionRef)
  
      // Map the weeks into an array with their data and document references
      const weeksMap = weeksSnapshot.docs.map((doc) => ({
        doc,
        data: doc.data(),
      }))
  
      // Sort the weeks by the 'week' field to maintain the original order
      weeksMap.sort((a, b) => a.data.week - b.data.week)
  
      const data: FilteredTrainingDayData[] = []
  
      // Iterate over each week
      for (const week of weeksMap) {
        const weekDoc = week.doc
        const weekData = week.data
        const weekNumber = weekData.week
        const weekUuid = weekDoc.id // This is the UUID you originally provided
  
        // Construct the training days collection reference
        const trainingDaysCollectionRef = collection(weekDoc.ref, trainingDays)
  
        // Get all training day documents within the current week
        const trainingDaysSnapshot = await getDocs(trainingDaysCollectionRef)
  
        // Map the training days into an array of TrainingDayData
        const trainingDaysArray: TrainingDayData[] = trainingDaysSnapshot.docs.map((doc) => doc.data() as TrainingDayData)
  
        // If needed, you can sort trainingDaysArray here based on a specific field
  
        // Push the week data into the result array
        data.push({
          week: weekNumber,
          trainingDays: trainingDaysArray,
        })
      }
  
      return data
    } catch (error) {
      logErrorToFirestore('[api] [getProgramActive]', error)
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
