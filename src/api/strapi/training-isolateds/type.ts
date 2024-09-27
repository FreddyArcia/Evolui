import { StrapiImageData, StrapiVideoData } from '../type'

export type GetTraIsolatedsResponse = TrainingIsolated[]
export type GetTraIsoByIdResponse = TrainingIsolated

export type GetTraIsolatedsPopulateResponse = TrainingIsolatedPopulate[]
export type GetTraIsoByIdPopulateResponse = TrainingIsolatedPopulate

export interface TrainingIsolated {
  data: {
    id: number
    attributes: TraIsoAttributes
  }
  meta: any
}

export interface TrainingIsolatedPopulate {
  data: {
    id: number
    attributes: TraIsoAttributes & {
      muscles: MusclesData
      equipment: EquipmentData
      Picture: StrapiImageData
      Stages: StagesData
    }
  } | null
  meta: any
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
  RefName: string
  Objective: string
  Location: string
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
  Z_Exercise: [] // Refatory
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
