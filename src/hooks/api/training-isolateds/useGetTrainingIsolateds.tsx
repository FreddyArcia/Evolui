import { getTrainingIsolateds } from '@Evolui/api/strapi/training-isolateds'
import {
  TrainingIsolated,
  TrainingIsolatedPopulate,
} from '@Evolui/api/strapi/training-isolateds/type'
import { useState } from 'react'

export const useGetTrainingIsolateds = ({ populate }: { populate?: boolean }) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [trainingIsolateds, setTrainingIsolateds] = useState<
    TrainingIsolatedPopulate[] | TrainingIsolated[] | null
  >(null)

  const handleGetTrainingIsolateds = async (createdBy?: number) => {
    setLoading(true)
    setError(null)
    try {
      const response = await getTrainingIsolateds({ populate: populate, createdBy: createdBy })
      const data = populate
        ? ((await response) as TrainingIsolatedPopulate[])
        : ((await response) as TrainingIsolated[])

      setTrainingIsolateds(data)
    } catch (error) {
      setError((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return {
    handleGetTrainingIsolateds,
    trainingIsolateds,
    loading,
    error,
  }
}
