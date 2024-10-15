import { MetaData, StrapiImageData, StrapiVideoData } from "../type"

export interface getExercisesResponse {
  data: Array<ExerciseData>
  meta: MetaData
}


export interface ExercisesData {
  id: number
  Type: string
  repeats_by_sets: number
  Main_exercise: {
    data: ExerciseData[] | null
  }
}

export interface ExerciseData {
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
