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
