import { DocumentData, getDocs, query, QuerySnapshot, Timestamp, where } from "firebase/firestore"
import { getTrainingsCollectionRef } from "./pathBuilder"

export const fetchTrainingsWithinRange = async (
    user_uuid: string,
    programDocId: string,
    latestCreatedAt: Timestamp
  ): Promise<QuerySnapshot<DocumentData>> => {
    const trainingsCollectionRef = getTrainingsCollectionRef(user_uuid, programDocId)
  
    // Define the range: start of the second to start of the next second
    const startOfSecond = new Timestamp(latestCreatedAt.seconds, 0)
    const endOfSecond = new Timestamp(latestCreatedAt.seconds + 1, 0)
  
    const trainingsWithLatestCreatedAtQuery = query(
      trainingsCollectionRef,
      where('created_at', '>=', startOfSecond),
      where('created_at', '<', endOfSecond)
    )
  
    const trainingsWithLatestSnapshot: QuerySnapshot = await getDocs(trainingsWithLatestCreatedAtQuery)
  
    return trainingsWithLatestSnapshot
  }