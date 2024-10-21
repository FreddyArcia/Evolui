import { TrainingDayData } from '@Evolui/api/strapi/programs/type'
import { TrainingData } from '@Evolui/api/training/type'

 export interface WeekTrainingData {
    id: string
    week: number
    days: TrainingDayData[]
  } 

export interface ProgramTrainingData {
  data: {
    uuid: string
    training: TrainingDayData
  }
}

export interface ProgramData {
  is_active: boolean
  program_uuid: string
  level: number
  number_of_weeks: number
}

export interface GetProgramActiveReturn {
  programData: ProgramData
  activeTrainings: ProgramTrainingData[]
}
