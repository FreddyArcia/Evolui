import { CreatedBy } from '../programs/type'
import { MetaData, StrapiImageData } from '../type'

export interface getTrainingIsoResponse {
  data: Array<Trainer> | Array<TrainerPopulate>
  meta: MetaData
}

export interface Trainer {
  id: number
  attributes: TrainerAttributes
}

export interface TrainerPopulate {
  id: number
  attributes: TrainerAttributes & {
    Picture: StrapiImageData
    TrainingType: TrainingType[]
  }
}
export interface TrainingType {
  id: number
  Type: string
}
interface TrainerAttributes {
  name: string
  updatedAt: string
  createdAt: string
  publishedAt: string
  uuid: string
  InstagramTag: string
  IsActive: boolean
  Description: string
  IsPopular: boolean
  createdBy: CreatedBy
}
