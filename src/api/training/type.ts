export interface TrainingResponse {
  data: TrainingData[]
}

export interface TrainingData {
  id: number
  last_updated: string
  title: string
  description: string
  image: string
  uriFileKey?: string
  program_name: string
  trainer_name: string
  training_data: TrainingLength
  warm_ups: WarmUpsType[]
  equipments: EquipmentT[]
  muscles: MusclesT[]
}

export type TrainingLength = {
  days: string
  difficulty_level: number
  time: number
  weeks: string
}

export type WarmUpsType = {
  id: number
  title: string
  steps: number
  repeats: string
  resource: string
}

export type EquipmentT = {
  id: number
  title: string
  image: string
  uriFileKey?: string
}
export type MusclesT = {
  id: number
  name: string
}
