import { ProgramTrainingData } from "../type"

export const validateUpdateData = (data?: ProgramTrainingData[]): boolean => {
    if (!data || data.length === 0) {
      console.warn('No data provided for update.')
      return false
    }
    return true
  }