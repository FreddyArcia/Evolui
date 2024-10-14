import { useGetTrainers } from '@Evolui/hooks/api/trainers/useGetTrainers'
import { useEffect, useMemo, useState } from 'react'

export const useTrainerListView = () => {
  const [searchValue, setSearchValue] = useState('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const { handleGetTrainers, trainers } = useGetTrainers({ populate: true })

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!trainers) {
        await handleGetTrainers()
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
    if(trainers){
     return trainers.filter((item) => {
      const name = item.attributes.name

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
    })}
  }, [trainers, searchValue])

  return { searchValue, setSearchValue, cleanData, loading, error }
}
