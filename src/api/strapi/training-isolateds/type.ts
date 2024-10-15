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
  attributes: TraIsoAttributes & {
    muscles: MusclesData
    equipment: EquipmentData
    Picture: StrapiImageData
    Stages: StagesData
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

interface StagesData {
  id: number
  Z_Stage?: string
  Z_Set: Array<Partial<SetData>> | []
}

interface SetData {
  id: number
  sets: number
  rest_sets: number
  rest_final_round: number
  Type: string
  Exercise: Array<ExercisesData & { Alternative: ExercisesData | [] }>
}

interface ExercisesData {
  id: number
  Type: string
  repeats_by_sets: number
  Main_exercise: {
    data: ExerciseData[] | null
  }
}

interface ExerciseData {
  id: number
  attributes: ExerciseAttributes
}

interface ExerciseAttributes {
  Name: string
  createdAt: string
  updatedAt: string
  uuid: string
  Type: string
  BodyParts: string
  Thumbnail: StrapiImageData
  Video: StrapiVideoData
  video_thumbnail: StrapiVideoData
}
