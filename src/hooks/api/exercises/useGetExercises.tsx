import { getExercises } from '@Evolui/api/strapi/exercises'
import { ExerciseData } from '@Evolui/api/strapi/exercises/type'
import { useState } from 'react'

export const useGetExercises = ({ populate }: { populate?: boolean }) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [exercises, setExercises] = useState<ExerciseData[] | null>(null)

  const handleGetExercises = async (): Promise<ExerciseData[] | null> => {
    setLoading(true)
    setError(null)
    try {
      const response = await getExercises()
      const data = (await response) as Array<ExerciseData>

      setExercises(data)
      return data
    } catch (error) {
      setError((error as Error).message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return {
    handleGetExercises,
    exercises,
    loading,
    error,
  }
}
