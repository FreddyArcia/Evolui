export interface TrainingResponse {
  data: TrainingData[]
}

export interface TrainingData {
  id: number
  title: string
  description: string
  image: string
  program_name: string
  trainer_name: string
  training_data: TrainingLength
  training_stages: TrainingStages
  equipments: EquipmentT[]
  muscles: MusclesT[]
  created_at: string
  modified_at: string
  added_local_at?: string
}
export interface TrainingLocalData {
  id: number
  title: string
  description: string
  image: string
  program_name: string
  trainer_name: string
  training_data: TrainingLength
  training_stages: TrainingStages
  equipments: EquipmentT[]
  muscles: MusclesT[]
  created_at: string
  modified_at: string
  added_local_at: string
}

export type TrainingLength = {
  days: string
  difficulty_level: number
  time: number
  weeks: string
}

export interface TrainingStages {
  warm_ups?: TrainingStageType[] | [] | null
  stretchings?: TrainingStageType[] | [] | null
  trainings?: TrainingStageType[] | [] | null
}

export interface TrainingStageType {
  id: number
  alternative?: Array<AlternativeTraining>
  is_done?: boolean
  is_active?: boolean
  is_open?: boolean
  sets_done?: number
}

export interface AlternativeTraining {
  id: number
  selected: boolean
  title: string
  type: 'time' | 'repeat' | 'rest' | string
  sets: number
  repeats_by_sets?: number
  rest_time?: number
  time_by_sets?: number
  resource?: TrainingResource
  records?: TrainingRecords[]
  observation?: string
}

export type TrainingRecords = {
  id?: number
  repeats?: number
  step?: number
  weight?: number
  date?: string
  time?: number
}

export type TrainingResource = {
  video?: string
  thumbnail?: string
}
export type EquipmentT = {
  id: number
  title: string
  image: string
}
export type MusclesT = {
  id: number
  name: string
}
