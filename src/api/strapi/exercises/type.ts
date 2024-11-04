import { MetaData, StrapiImageData, StrapiVideoData } from "../type"

export interface getExercisesResponse {
  data: Array<ExerciseData>
  meta: MetaData
}


export interface ExercisesData {
  id: number
  Type: 'Time' | 'Repeat'
  repeats_by_sets: number
  is_done?: boolean
  Main_exercise: {
    data: ExerciseData | null
  }
}

export interface ExerciseData {
  id: number
  attributes: ExerciseAttributes
}

export interface ExerciseAttributes {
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
