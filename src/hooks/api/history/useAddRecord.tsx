import {
  CreateRecordProps,
  handleCreateRecord,
} from '@Evolui/api/firestore/fitness/records/libs/handleCreateRecord'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { useState } from 'react'

export const useAddRecordExercise = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchAddRecord = async (data: CreateRecordProps) => {
    setLoading(true)
    setError('')
    try {
      const response = await handleCreateRecord(data)
      return response
    } catch (error) {
      logErrorToFirestore('[fetchAddRecord]', error)
      console.error('[Error] [fetchAddRecord]', error)
      setError(String(error))
      return null
    } finally {
      setLoading(true)
    }
  }
  return { fetchAddRecord, loading, error }
}
