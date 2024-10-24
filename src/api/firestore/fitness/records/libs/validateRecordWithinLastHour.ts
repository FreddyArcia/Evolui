import { doc, getDoc, collection, getDocs, query, where } from 'firebase/firestore'
import moment from 'moment'
import { firestore } from '@Evolui/firebase/config'
import { logErrorToFirestore } from '@Evolui/utils/logError'

const main = 'fitness'
const records = 'records'
const trainings = 'trainings'
const histories = 'histories'

export const validateRecordWithinLastHour = async ({
  user_uuid,
  exercise_uuid,
  training_uuid,
}: {
  user_uuid: string
  exercise_uuid: string
  training_uuid: string
}): Promise<any | null> => {

  const recordPath = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}`
  console.log('[PREV] [validateRecordWithinLastHour]', {
    recordPath,
    user_uuid,
    exercise_uuid,
    training_uuid,
  })

  try {
    // Check if the record path exists
    const recordRef = doc(firestore, recordPath)
    const recordSnap = await getDoc(recordRef)

    if (recordSnap.exists()) {
      // Fetch all histories associated with this record
      const historyCollectionPath = `${main}/${user_uuid}/${records}/${exercise_uuid}/${trainings}/${training_uuid}/${histories}`
      const historyCollectionRef = collection(firestore, historyCollectionPath)
      const historySnapshot = await getDocs(historyCollectionRef)

      if (!historySnapshot.empty) {
        const now = moment()
        let existingHistory = null

        historySnapshot.forEach((doc) => {
          const data = doc.data()
          const historyUUID = data.history_uuid

          // Extract the moment timestamp from the UUID
          const timestampString = historyUUID.split('-').slice(1).join('-')
          const historyTime = moment(timestampString, 'ddd-MMM-DD-YYYY-HH-mm-ss')

          // Check if this history was created within the last hour
          if (now.diff(historyTime, 'hours') < 5) {
            existingHistory = data
          }
        })

        if (existingHistory) {
          // console.log('[Existing History Found]', existingHistory)
          return existingHistory
        } else {
          // console.log('[No history found within the last hour]')
          return null
        }
      } else {
        // console.log('No histories found')
        return null
      }
    } else {
      // console.log('Record does not exist')
      return null
    }
  } catch (error) {
    logErrorToFirestore('[validateRecordWithinLastHour]', error)
    console.error('[Error] [validateRecordWithinLastHour]', error)
    return null
  }
}
