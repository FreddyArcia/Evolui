import { ProgramHistory } from '@Evolui/api/firestore/fitness/type'
import { TrainingIsolatedPopulate } from '../training-isolateds/type'
import { MetaData, StrapiImageData } from '../type'

export interface getProgramsResponse {
  data: Array<Program> | Array<ProgramPopulate>
  meta: MetaData
}

export interface Program {
  id: number
  attributes: ProgramAttributes
}

export interface ProgramPopulate {
  id: number
  attributes: ProgramAttributes & {
    Picture: StrapiImageData
    beginner_level: ProgramLevel[] | []
    middle_level: ProgramLevel[] | []
    advanced_level: ProgramLevel[] | []
  }
}

export interface HandleGetActiveProgramResponse {
  activeProgram: ProgramPopulate
  numberOfWeeks: number
  level: number
  history: ProgramHistory
}

interface ProgramAttributes {
  Name: string
  updatedAt: string
  createdAt: string
  publishedAt: string
  uuid: string
  RefName: string
  Location: string
  Objective: string
  Style: string
  Description: string
  IsPopular: boolean
  createdBy: CreatedBy
}

export interface CreatedBy {
  id: number
  firstname: string
  lastname: string
  email: string
}

export interface ProgramLevel {
  id: number
  training_x_weeks: string
  Week: ProgramLevelWeek[] | []
}

export type ProgramLevelWeek = {
  id: number
  Order: number
  Name: string
} & ProgramLevelDay

export type ProgramLevelDay = {
  [key in
    | 'trainingDay1'
    | 'trainingDay2'
    | 'trainingDay3'
    | 'trainingDay4'
    | 'trainingDay5'
    | 'trainingDay6'
    | 'trainingDay7']: {data: TrainingIsolatedPopulate | null}
}

export interface TrainingDayData {
  data: {
    name: string
    training_uuid: string
    image_url: string | null
    date?: string
    notification?: string
    is_done?: boolean
    customTraining_uuid?: string
  } | null
}

export interface FilteredTrainingDayData {
  week: number
  trainingDays: TrainingDayData[]
}

export interface StoredDataCalendarFitness {
  data: FilteredTrainingDayData[]
  numberOfWeeks: number
  level: number
}