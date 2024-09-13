export type TrainingCategory = 'warm_ups' | 'stretchings' | 'trainings' | string
export type AlternativeType = 'time' | 'repeat' | 'rest' | string
export type EquipmentT = {
  id: number
  title: string
  image: string
}
export type MusclesT = {
  id: number
  name: string
}

export type ScheduleEntry = {
  id: number
  date: string
  notification: string
}

export type TrainingLength = {
  days: string
  difficulty_level: number
  time: number
  weeks: string
  schedule: ScheduleEntry[]
}

export interface TrainingResponse {
  data: TrainingData[]
}

export interface TrainingData {
  id?: number
  title?: string
  description?: string
  image?: string
  program_name?: string
  trainer_name?: string
  training_data?: TrainingLength
  training_stages?: TrainingStages[]
  equipments?: EquipmentT[]
  muscles?: MusclesT[]
  created_at?: string
  modified_at: string
  added_local_at?: string
}

export interface TrainingStages {
  id: number
  category: TrainingCategory
  rounds: RoundTraining[]
}

export interface RoundTraining {
  id: number
  sets: number
  exercises?: Exercise[]
  sets_done?: number
  rest_sets: number
  rest_round: number
  rest_final_round: number
}

export interface Exercise {
  id: number
  alternative: AlternativeTraining[]
  is_done?: boolean
}

export interface AlternativeTraining {
  id: number
  title: string
  type: AlternativeType
  is_selected: boolean
  time_by_sets?: number
  repeats_by_sets?: number
  info?: string
  resource?: TrainingResource
  
  records?: TrainingRecords[]
}

export type TrainingRecords = {
  id: number
  repeats?: number
  step?: number
  weight?: number
  date?: string
  time?: number 
}

export type TrainingResource = {
  video?: string
  video_thumbnail?: string
  thumbnail?: string
}

