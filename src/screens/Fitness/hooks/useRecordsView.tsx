import { useGetExercises } from '@Evolui/hooks/api/exercises/useGetExercises'
import { useEffect, useMemo, useState } from 'react'

export const useRecordsView = () => {
  const [searchValue, setSearchValue] = useState('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const { handleGetExercises, exercises } = useGetExercises({ populate: true })

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!exercises) {
        await handleGetExercises()
      }
    } catch (error) {
      setError(true)
      console.error('\n[Error] [fetching data in useFilteringResult]:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const cleanData = useMemo(() => {
    if (exercises) {
      return exercises.filter((item) => {
        const name = item.attributes.Name

        // Normalizamos tanto el valor buscado como el nombre del programa
        const normalizedSearchValue = searchValue
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
        const normalizedName = name
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()

        return normalizedName.includes(normalizedSearchValue)
      })
    }
  }, [exercises, searchValue])

  const filterByBodyTop = useMemo(
    () => (cleanData ? cleanData.filter((i) => i.attributes.BodyParts === 'Parte superior') : []),
    [cleanData]
  )

  const filterByBodyBottom = useMemo(
    () => (cleanData ? cleanData.filter((i) => i.attributes.BodyParts === 'Parte inferior') : []),
    [cleanData]
  )

  return {
    searchValue,
    setSearchValue,
    cleanData,
    filterByBodyTop,
    filterByBodyBottom,
    loading,
    error,
  }
}
