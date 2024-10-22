import { DocumentData, QuerySnapshot } from "firebase/firestore"
import { ProgramTrainingData } from "../type"

export const mapTrainings = (trainingsSnapshot: QuerySnapshot<DocumentData>): ProgramTrainingData[] => {
    return trainingsSnapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        data: {
          uuid: data?.data.uuid,
          training: { data: { ...data.data } },
        },
      }
    }).filter(training => training.data.uuid && training.data.training) // Ensures no undefined fields
  }