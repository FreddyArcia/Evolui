import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useEffect, useMemo, useState } from 'react'

export interface FilterData {
  view: string
  place: string
  level: string
  style: string
  objective: string
  trainer: string
  training_uuid: string
}

export const useFilteringResult = (filterData: Partial<FilterData>) => {
  const { view, objective, style, trainer, place, level } = filterData

  const filtersAdded =
    (!!objective && objective !== 'all') ||
    (!!style && style !== 'all') ||
    (!!trainer && trainer !== 'all') ||
    (!!place && place !== 'all') ||
    (!!level && level !== 'all')

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const [searchValue, setSearchValue] = useState('')

  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  // Fetch data on mount
  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!programs && view === 'programs') {
        await handleGetPrograms()
      }
      if (!trainingIsolateds && view === 'training-isolateds') {
        await handleGetTrainingIsolateds()
      }
    } catch (error) {
      setError(true)
      console.error('\n[Error] [fetching data in useFilteringResult]:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    console.log('\n[filtersAdded]', filtersAdded, objective)
    fetchData()
  }, [view])

  const filterPrograms = (data: ProgramPopulate[] | TrainingIsolatedPopulate[]): ProgramPopulate[] | TrainingIsolatedPopulate[] => {
    if (view === 'programs') {
      return (data as ProgramPopulate[]).filter((item) => {
        const matchesObjective =
          objective && objective !== 'all'
            ? item.attributes.Objective.toLowerCase() === objective.toLowerCase()
            : true
        const matchesStyle =
          style && style !== 'all'
            ? item.attributes.Style.toLowerCase() === style.toLowerCase()
            : true
        const matchesTrainer =
          trainer && trainer !== 'all' ? String(item.attributes.createdBy.id) === trainer : true
        const matchesPlace =
          place && place !== 'all'
            ? item.attributes.Location.toLowerCase() === place.toLowerCase()
            : true
  
        return matchesObjective && matchesStyle && matchesTrainer && matchesPlace
      })
    } else {
      return (data as TrainingIsolatedPopulate[]).filter((item) => {
        const matchesObjective =
          objective && objective !== 'all'
            ? item.attributes.Objective.toLowerCase() === objective.toLowerCase()
            : true
        const matchesStyle =
          style && style !== 'all'
            ? item.attributes.Style.toLowerCase() === style.toLowerCase()
            : true
        const matchesTrainer =
          trainer && trainer !== 'all' ? String(item.attributes.createdBy.id) === trainer : true
        const matchesPlace =
          place && place !== 'all'
            ? item.attributes.Location.toLowerCase() === place.toLowerCase()
            : true
        const matchesLevel =
          level && level !== 'all'
            ? item.attributes.Level.toLowerCase() === level.toLowerCase()
            : true
  
        return matchesObjective && matchesStyle && matchesTrainer && matchesPlace && matchesLevel
      })
    }
  }
  

  const switchData = () => {
    if (programs && view === 'programs') {
      return filterPrograms(programs as ProgramPopulate[])
    } else if (trainingIsolateds && view === 'training-isolateds') {
      return filterPrograms(trainingIsolateds as TrainingIsolatedPopulate[])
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

  const refreshData = async () => {
    fetchData()
  }

  return { searchValue, setSearchValue, cleanData, view, loading, error, refreshData, filtersAdded }
}
