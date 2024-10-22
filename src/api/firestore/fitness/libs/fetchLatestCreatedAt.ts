import { getDocs, limit, orderBy, query, QuerySnapshot, Timestamp } from "firebase/firestore"
import { getTrainingsCollectionRef } from "./pathBuilder"

export const fetchLatestCreatedAt = async (
    user_uuid: string,
    programDocId: string
  ): Promise<Timestamp | null> => {
    const trainingsCollectionRef = getTrainingsCollectionRef(user_uuid, programDocId)
  
    const latestCreatedAtQuery = query(
      trainingsCollectionRef,
      orderBy('created_at', 'desc'),
      limit(1)
    )
  
    const latestCreatedAtSnapshot: QuerySnapshot = await getDocs(latestCreatedAtQuery)
  
    if (latestCreatedAtSnapshot.empty) {
      console.error('[fetchLatestCreatedAt] No trainings found for the active program.')
      return null
    }
  
    const latestCreatedAt = latestCreatedAtSnapshot.docs[0].data().created_at as Timestamp
  
    return latestCreatedAt
  }