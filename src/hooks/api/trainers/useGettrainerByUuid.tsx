import { getTrainerByUuid } from '@Evolui/api/strapi/trainers'
import { Trainer, TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { useState } from 'react'

export const useGetTrainerByUuid = ({ populate }: { populate: boolean }) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [trainer, setTrainer] = useState<TrainerPopulate | Trainer | null>(null)

  const handleGetTrainerByUuid = async (uuid: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await getTrainerByUuid({ uuid: uuid, populate: populate })
      const data = populate ? ((await response) as TrainerPopulate) : ((await response) as Trainer)

      setTrainer(data)
      return data
    } catch (error) {
      setError((error as Error).message)
      return (error as Error).message
    } finally {
      setLoading(false)
    }
  }

  return {
    handleGetTrainerByUuid,
    trainer,
    loading,
    error,
  }
}
