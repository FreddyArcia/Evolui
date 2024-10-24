import { NotificationData } from '@Evolui/screens/Fitness/type'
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
  attributes: ProgramAttributes &
    ProgramLevelKey & {
      Picture: StrapiImageData
    }
}

interface ProgramAttributes {
  Name: string
  updatedAt: string
  createdAt: string
  publishedAt: string
  uuid: string
  RefName: string
  Location: FitnessPlace
  Objective: string
  Style: string
  Description: string
  IsPopular: boolean
  createdBy: CreatedBy
}
export type FitnessPlace = 'Casa' | 'Ginásio'
export interface CreatedBy {
  id: number
  firstname: string
  lastname: string
  email: string
}

export type ProgramLevelKey = {
  [key in 'beginner_level' | 'middle_level' | 'advanced_level']: Array<{
    id: number
    training_x_weeks: string
    Week: ProgramLevelWeek[] | []
  }>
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
    | 'trainingDay7']: { data: TrainingIsolatedPopulate | null }
}

export interface TrainingDayData {
  data: {
    name: string
    training_uuid: string
    image_url: string | null
    date?: string
    notification?: string
    is_done?: boolean
    uuid?: string
  } | null
  notificationData?: NotificationData | null
  notification_uuid?: string | null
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
