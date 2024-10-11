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

export interface TraIsoAttributes {
  Name: string
  updatedAt: string
  createdAt: string
  publishedAt: string
  uuid: string
  Level: string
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
  Z_Stage: string
  Z_Set: SetData
}

interface SetData {
  id: number
  sets: number
  rest_sets: number
  rest_final_round: number
  Type: string
  exercises: ExercisesData
}

interface ExercisesData {
  data: ExerciseData[]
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
  Type: 'Time'
  repeats_by_sets: number
  Location: 'Casa'
  Objective: 'Emagrecer'
  RefName: string
  Alternatives: []
  Thumbnail: StrapiImageData
  Video: StrapiVideoData
  video_thumbnail: StrapiVideoData
}
