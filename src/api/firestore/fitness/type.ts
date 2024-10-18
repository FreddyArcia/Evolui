import { TrainingDayData } from "@Evolui/api/strapi/programs/type"

export interface WeekTrainingData {
    id: string
    week: number
    days: TrainingDayData[]
  }

export interface ProgramHistory {
    id: string
    history_uuid: string
    created_at: Date
    weeks: WeekTrainingData[]
}

export interface ProgramData {
  is_active: boolean
  program_uuid: string
  level: number
  number_of_weeks: number
}

export interface GetProgramActiveReturn {
  programData: ProgramData
  histories: ProgramHistory 
}
