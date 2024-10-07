import { useEffect, useState } from 'react'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'

export const useFitnessScreen = () => {
  const [step, setStep] = useState(0)
  const [refreshing, setRefreshing] = useState(false)

  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  // Fetch data on mount
  useEffect(() => {
    console.log('[useFitnessScreen programs:]', programs)
    if (!programs) handleGetPrograms()
    if (!trainingIsolateds) handleGetTrainingIsolateds()
  }, [])

  // Refresh function to be called when pulling down the screen
  const refreshData = async () => {
    //setRefreshing(true)
    await Promise.all([handleGetPrograms(), handleGetTrainingIsolateds()])
    setRefreshing(false)
  }

  return { step, setStep, refreshing, refreshData, programs, trainingIsolateds }
}
