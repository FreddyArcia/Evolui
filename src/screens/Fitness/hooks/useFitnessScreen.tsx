import { useEffect, useState } from 'react'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useGetTrainerByUuid } from '@Evolui/hooks/api/trainers/useGettrainerByUuid'
import { Trainer } from '@Evolui/api/strapi/trainers/type'
import { useGetTrainers } from '@Evolui/hooks/api/trainers/useGetTrainers'

export const useFitnessScreen = () => {
  const [step, setStep] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)
  
  const { handleGetTrainers, trainers } = useGetTrainers({ populate: true })
  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!trainers) {
        await handleGetTrainers()
      }
      if (!programs) {
        await handleGetPrograms()
      }
      if (!trainingIsolateds) {
        await handleGetTrainingIsolateds()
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
    // await Promise.all([handleGetPrograms(), handleGetTrainingIsolateds()])
    // setRefreshing(false)
  }

  return { step, setStep, refreshing, refreshData, programs, trainingIsolateds, trainers, loading, error }
}
