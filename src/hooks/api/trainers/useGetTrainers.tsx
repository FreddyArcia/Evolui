import { getPrograms } from '@Evolui/api/strapi/programs'
import { getTrainers } from '@Evolui/api/strapi/trainers'
import { Trainer, TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { useState } from 'react'

export const useGetTrainers = ({ populate }: { populate?: boolean }) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [trainers, setTrainers] = useState<TrainerPopulate[] | Trainer[] | null>(null)

  const handleGetTrainers = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await getTrainers({ populate: populate })
      const data = populate
        ? ((await response) as TrainerPopulate[])
        : ((await response) as Trainer[])

      setTrainers(data)
    } catch (error) {
      setError((error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return {
    handleGetTrainers,
    trainers,
    loading,
    error,
  }
}
