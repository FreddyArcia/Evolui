import { TrainingIsolatedPopulate } from '../training-isolateds/type'
import { StrapiImageData } from '../type'

export type GetProgramsResponse = Program[]
export type GetProgramByIdResponse = Program

export type GetProgramsPopulateResponse = ProgramPopulate[]
export type GetProgramByIdPopulateResponse = ProgramPopulate

interface Program {
  data: {
    id: number
    attributes: ProgramAttributes
  }
  meta: any
}

interface ProgramPopulate {
  data: {
    id: number
    attributes: ProgramAttributes
    Picture: StrapiImageData
    beginner_level: ProgramLevel[] | []
    middle_level: ProgramLevel[] | []
    advanced_level: ProgramLevel[] | []
  }
  meta: any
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
}

interface ProgramLevel {
  id: number
  training_x_weeks: string
  Week: ProgramLevelWeek[] | []
}

type ProgramLevelWeek = {
  id: number
  Order: number
  Name: string
} & ProgramLevelDay

type ProgramLevelDay = {
  [key in
    | 'trainingDay1'
    | 'trainingDay2'
    | 'trainingDay3'
    | 'trainingDay4'
    | 'trainingDay5'
    | 'trainingDay6'
    | 'trainingDay7']: TrainingIsolatedPopulate
}
