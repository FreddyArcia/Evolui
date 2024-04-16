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
  warm_ups?: TrainingStageType[]
  stretchings?: TrainingStageType[]
  trainings?: TrainingStageType[]
}

export type TrainingStageType = {
  id: number
  title: string
  steps: number
  repeats: string
  resource?: string
  icon?: string
  done?: boolean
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
