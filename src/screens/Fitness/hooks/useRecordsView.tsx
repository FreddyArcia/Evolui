import { getRecords } from '@Evolui/api/firestore/fitness/records'
import { ExerciseData } from '@Evolui/api/strapi/exercises/type'
import { useGetExercises } from '@Evolui/hooks/api/exercises/useGetExercises'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useEffect, useMemo, useState } from 'react'

export const useRecordsView = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const [searchValue, setSearchValue] = useState('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)
  const [records, setRecords] = useState<Array<{
    exercise_uuid: string
  }> | null>(null)

  const { handleGetExercises, exercises } = useGetExercises({ populate: true })

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!exercises) {
        await handleGetExercises()
      }
      if (!records) {
        const recordsData = await getRecords(appStore?.user?.user_uuid!)
        setRecords(recordsData)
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

  const exercisesWithRecords = useMemo(() => {
    if (exercises && records) {
      console.log('[exercises, records]', exercises, records)
      return exercises.filter((exercise: ExerciseData) =>
        records.some((record) => record.exercise_uuid === exercise.attributes.uuid)
      )
    }
    return []
  }, [exercises, records])

  const cleanData = useMemo(() => {
    if (exercisesWithRecords) {
      return exercisesWithRecords.filter((item) => {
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
  }, [exercises, searchValue, exercisesWithRecords])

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
