import { getWishedTraining } from '@Evolui/api/firestore/wished'
import { WishedTrainingData } from '@Evolui/api/firestore/wished/type'
import { useState } from 'react'

export const useGetWishedTraining = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [trainingWished, setTrainingWished] = useState<WishedTrainingData[] | null>(null)

  const handleGetWishedTraining = async (user_uuid: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await getWishedTraining(user_uuid)
      setTrainingWished((response as WishedTrainingData[]) ?? [])
    } catch (error) {
      setError((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return { handleGetWishedTraining, trainingWished, error, loading }
}
