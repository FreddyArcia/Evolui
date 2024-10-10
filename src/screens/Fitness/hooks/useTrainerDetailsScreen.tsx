import { useEffect, useState } from 'react'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useGetTrainerByUuid } from '@Evolui/hooks/api/trainers/useGettrainerByUuid'
import { Trainer } from '@Evolui/api/strapi/trainers/type'

export const useTrainerDetailsScreen = (trainer_uuid: string) => {
  const [step, setStep] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [errro, setError] = useState<boolean>(false)

  const { handleGetTrainerByUuid, trainer } = useGetTrainerByUuid({ populate: true })
  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })
  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!trainer) {
        const result = await handleGetTrainerByUuid(trainer_uuid)
        if ((result as Trainer).attributes.createdBy.id) {
          const createdBy = (result as Trainer).attributes.createdBy.id
          if (!programs) {
            await handleGetPrograms(createdBy)
          }
          if (!trainingIsolateds) {
            await handleGetTrainingIsolateds(createdBy)
          }
        }
      }
    } catch (error) {
      setError(true)
      console.error('\n[Error] [fetching data in useTrainerDetailsScreen]:', error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const refreshData = async () => {
    fetchData()
    //await Promise.all([handleGetTrainerByUuid(trainer_uuid), handleGetPrograms(), handleGetTrainingIsolateds()])
    //setRefreshing(false)
  }

  return {
    step,
    setStep,
    refreshing,
    refreshData,
    programs,
    trainingIsolateds,
    trainer,
    loading,
    errro,
  }
}
