import { FitnessPlace, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedPopulate, TrainingLevel } from '@Evolui/api/strapi/training-isolateds/type'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useGetWishedProgram } from '@Evolui/hooks/api/wishedList/useGetWishedProgram'
import { FitnessListBy, FitnessView } from '@Evolui/hooks/useNavigateTo'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useEffect, useMemo, useState } from 'react'
import { filtersAddedFc } from '../libs/filtersAdded'
import { switchData } from '../libs/switchData'
import { useGetWishedTraining } from '@Evolui/hooks/api/wishedList/useGetWishedTraining'

export interface FilterData {
  view: FitnessView
  listBy: FitnessListBy
  Location: FitnessPlace | 'all'
  Level: TrainingLevel | 'all' 
  Style: string
  Objective: string
  trainer: string
  training_uuid: string
}

export const useFilteringResult = (filterData: Partial<FilterData>) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { view } = filterData

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const [searchValue, setSearchValue] = useState('')

  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })
  const { handleGetWishedProgram, programWished } = useGetWishedProgram()
  const { handleGetWishedTraining, trainingWished } = useGetWishedTraining()

  // Fetch data on mount
  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!programs && view === 'programs') {
        await handleGetPrograms()
        await handleGetWishedProgram(appStore?.user?.user_uuid!)
      }
      if (!trainingIsolateds && view === 'training-isolateds') {
        await handleGetTrainingIsolateds()
        await handleGetWishedTraining(appStore?.user?.user_uuid!)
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
  }, [view])

  const cleanData = useMemo(() => {
    return switchData({
      filterData,
      programs: programs as ProgramPopulate[],
      trainingIsolateds: trainingIsolateds as TrainingIsolatedPopulate[],
      programWished: programWished!,
      trainingWished: trainingWished!,
    }).filter((item) => {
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

  const filtersAdded = useMemo(() => filtersAddedFc(filterData), [filterData])

  return {
    searchValue,
    setSearchValue,
    cleanData,
    view,
    loading,
    error,
    refreshData,
    filtersAdded,
    programWished,
    trainingWished,
  }
}
