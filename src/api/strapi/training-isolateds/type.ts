import { ExercisesData } from '../exercises/type'
import { CreatedBy } from '../programs/type'
import { MetaData, StrapiImageData, StrapiVideoData } from '../type'

export interface getTainingIsoResponse {
  data: Array<TrainingIsolated> | Array<TrainingIsolatedPopulate>
  meta: MetaData
}

export interface TrainingIsolated {
  id: number
  attributes: TraIsoAttributes
}

export interface TrainingIsolatedPopulate {
  id: number
  attributes: TraIsoAttributes &
    StagesData & {
      muscles: MusclesCollection
      equipment: EquipmentCollection
      Picture: StrapiImageData
    }
}

export type StagesData = AditionalsStages & { main_training: Array<Partial<SetData>> }
export type StagesDataToPlayer = AditionalsStagesToPlayer & {
  main_training: Array<Partial<SetData>>
}

export type TrainingLevel = 'Iniciante' | 'Intermédio' | 'Avançado'

export interface TraIsoAttributes {
  Name: string
  updatedAt: string
  createdAt: string
  publishedAt: string
  uuid: string
  Level: TrainingLevel
  Description: string
  Time: number
  Style: string
  RefName: string
  Objective: string
  Location: string
  IsPopular: boolean
  createdBy: CreatedBy
}

export interface MusclesCollection {
  data: Array<MusclesData> | null
}

export interface MusclesData {
  id: number
  attributes: MuscleAttributes
}

interface MuscleAttributes {
  uuid: string
  createdAt: string
  updatedAt: string
  name: string
}

export interface EquipmentCollection {
  data: Array<EquipmentData> | null
}

export interface EquipmentData {
  id: number
  attributes: EquipmentAttributes
}

interface EquipmentAttributes {
  uuid: string
  createdAt: string
  updatedAt: string
  title: string
  image: StrapiImageData
}

export interface SetData {
  id: number
  sets: number
  sets_done?: number
  rest_sets: number
  rest_final_round: number
  Type: string
  Exercise: Array<ExercisesData & { Alternative: Array<ExercisesData> | [] }>
}
export type ExerciseItem = ExercisesData & { Alternative: Array<ExercisesData> | [] }

export type AditionalsStages = {
  [key in 'stretche' | 'warm_up']: { data: AditionalsStagesData | null }
}
export type AditionalsStagesToPlayer = {
  [key in 'stretche' | 'warm_up']?: Array<Partial<SetData>>
}

interface AditionalsStagesData {
  id: number
  attributes: {
    Sets: Array<Partial<SetData>> | []
  }
}
