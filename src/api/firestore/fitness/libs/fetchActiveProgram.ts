import { DocumentData, getDoc, getDocs, query, QuerySnapshot, where } from "firebase/firestore"
import { getProgramDocRef, getProgramsCollectionRef } from "./pathBuilder"
import { ProgramData } from "../type"

export const fetchActiveProgram = async (
    user_uuid: string,
    program_uuid: string
  ): Promise<DocumentData | null> => {
    try {
      // Get the DocumentReference using the helper function
      const programDocRef = getProgramDocRef(user_uuid, program_uuid)
  
      // Fetch the document snapshot
      const programDocSnapshot = await getDoc(programDocRef)
  
      // Check if the document exists
      if (!programDocSnapshot.exists()) {
        console.warn(`[fetchActiveProgram] No program found with UUID: ${program_uuid} for user: ${user_uuid}`)
        return null
      }
  
      // Get the data and verify if it's active
      const programData = programDocSnapshot.data() as ProgramData
  
      if (!programData.is_active) {
        console.warn(`[fetchActiveProgram] Program with UUID: ${program_uuid} is not active.`)
        return null
      }
  
      return {
        doc: programDocSnapshot,
        data: programData,
      }
    } catch (error) {
      console.error('[fetchActiveProgram] Error fetching active program:', error)
      return null
    }
  }