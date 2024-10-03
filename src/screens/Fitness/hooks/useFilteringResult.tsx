import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useMemo, useState } from 'react'

export const useFilteringResult = () => {
  const [searchValue, setSearchValue] = useState('')
  const { view, objetive, style, trainer, place } = useLocalSearchParams()

  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  // Fetch data on mount
  useEffect(() => {
    if (!programs && view === 'programs') handleGetPrograms()
    if (!trainingIsolateds && view === 'training-isolateds') handleGetTrainingIsolateds()
  }, [])

  const switchData = () => {
    if (programs && view === 'programs') {
      return programs
    } else if (trainingIsolateds && view === 'training-isolateds') {
      return trainingIsolateds
    } else {
      return []
    }
  }

  const cleanData = useMemo(() => {
    return switchData().filter((item) => {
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
  }, [programs, trainingIsolateds, searchValue])

  return { searchValue, setSearchValue, cleanData, view }
}
