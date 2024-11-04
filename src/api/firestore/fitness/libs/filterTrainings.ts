import { CollectionReference, getDocs } from 'firebase/firestore'
import { getMostRecentTrainingUuid } from './getMostRecentTrainingUuid'

export const filterTrainings = async (trainingsCollectionRef: CollectionReference): Promise<string[]> => {
    const entries: string[] = []
    const filteredUuids: string[] = []
  
    try {
      const trainingsSnapshot = await getDocs(trainingsCollectionRef)
  
      trainingsSnapshot.forEach((docSnap) => {
        const data = docSnap.data()
        const training_uuid: string = data.data.uuid
  
        if (training_uuid && training_uuid.endsWith('001')) {
          entries.push(training_uuid)
        }
      })
  
      const mostRecentUuid = getMostRecentTrainingUuid(entries)
  
      if (!mostRecentUuid) {
        console.error('[Error] No UUID ending with "001" found.')
        return []
      }
  
      // Extract the base UUID without the trailing '001'
      const searchUuidQuery = mostRecentUuid.replace(/-001$/, '')
    
      // Find all UUIDs that include the base UUID (excluding the '001' suffix)
      trainingsSnapshot.forEach((docSnap) => {
        const data = docSnap.data()
        const training_uuid: string = data.data.uuid
  
        if (training_uuid && training_uuid.includes(searchUuidQuery)) {
          filteredUuids.push(training_uuid)
        }
      })
  
      return filteredUuids
    } catch (error) {
      console.error('[Error] [filterTrainings]', error)
      throw error
    }
  }