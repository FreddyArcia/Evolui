export type SetsData = {
  id: string
  size: number
  repit: number
}

export interface RecordData {
  id?: string
  category: string
  training_id: string
  stage_id: string
  round_id: string
  exercise_id: string
  alternative_id: string
  date: string
  sets: Array<SetsData>
}

export interface GetRecordsByAlternativeIdData {
  user_uuid: string
  training_id: string
  stage_id: string
  round_id: string
  exercise_id: string
  alternative_id: string
}

export type UpdateRecordsData = Partial<RecordData>
