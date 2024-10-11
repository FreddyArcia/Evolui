import { getWishedTraining } from '@Evolui/api/firestore/wished'
import { WishedTrainingData } from '@Evolui/api/firestore/wished/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useState } from 'react'

export const useGetWishedTraining = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [trainingWished, setTrainingWished] = useState<WishedTrainingData[] | null>(null)

  const handleGetWishedTraining = async (user_uuid: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await getWishedTraining(user_uuid)
      setTrainingWished((response as WishedTrainingData[]) ?? [])
      return response
    } catch (error) {
      setError((error as Error).message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const isTrainingWished = async ({
    training_uuid,
    reload,
  }: {
    training_uuid: string
    reload?: boolean
  }): Promise<boolean> => {
    if (!trainingWished || reload) {
      const response = await handleGetWishedTraining(appStore?.user?.user_uuid!)
      if (!response) return false
      return response?.some((wished) => wished.training_uuid === training_uuid) ?? false
    }
    return trainingWished?.some((wished) => wished.training_uuid === training_uuid) ?? false
  }

  return { handleGetWishedTraining, trainingWished, error, loading, isTrainingWished }
}
