import { ExercisesData } from '../exercises/type'
import { CreatedBy } from '../programs/type'
import { MetaData, StrapiImageData, StrapiVideoData } from '../type'

export interface getProgramsResponse {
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
    AditionalsStages & {
      muscles: MusclesData
      equipment: EquipmentData
      Picture: StrapiImageData
      main_training: Array<Partial<SetData>>
    }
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

interface MusclesData {
  data: [
    {
      id: number
      attributes: MuscleAttributes
    },
  ]
}

interface MuscleAttributes {
  uuid: string
  createdAt: string
  updatedAt: string
  name: string
}

interface EquipmentData {
  data: [
    {
      id: number
      attributes: EquipmentAttributes
    },
  ]
}

interface EquipmentAttributes {
  uuid: string
  createdAt: string
  updatedAt: string
  title: string
  image: StrapiImageData
}

interface SetData {
  id: number
  sets: number
  rest_sets: number
  rest_final_round: number
  Type: string
  Exercise: Array<ExercisesData & { Alternative: ExercisesData | [] }>
}

type AditionalsStages = {
  [key in 'stretche' | 'warm_up']: { data: AditionalsStagesData | null }
}

interface AditionalsStagesData {
  id: number
  attributes: {
    Sets: Array<Partial<SetData>> | []
  }
}
