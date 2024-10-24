export type AddRecordResponse = Array<RecordsData>

export interface RecordsData {
  exercise_uuid: string
  goals_records: Array<{
    id: number
    date: Date
    hits: number
    weight: number
  }>
}

export type GetHistoriesResponse = Array<GetHistoriesData>

export interface GetHistoriesData {
  date: Date
  history_uuid: string
  sets: Array<HistoriesSets>
}

export interface HistoriesSets {
  id: number
  hits: number
  weight: number
}
