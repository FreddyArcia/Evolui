import { useEffect, useState } from 'react'
import { useGetActiveProgram, useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useGetTrainerByUuid } from '@Evolui/hooks/api/trainers/useGettrainerByUuid'
import { Trainer } from '@Evolui/api/strapi/trainers/type'
import { useGetTrainers } from '@Evolui/hooks/api/trainers/useGetTrainers'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useAtom } from 'jotai'
import { hasActiveProgram } from '@Evolui/store/fitness/hasActiveProgram'
import { getProgramActive } from '@Evolui/api/firestore/fitness'
import { act } from '@testing-library/react-native'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { currentActiveProgramAtom } from '@Evolui/store/fitness/currentActiveProgram'
import { canceledProgram } from '@Evolui/store/fitness/canceledProgram'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'

export const useFitnessScreen = () => {
  const [activeProgramAtom, setActiveProgramAtom] = useAtom(hasActiveProgram)
  const [cancelProgramAtom, setCancelProgramAtom] = useAtom(canceledProgram)
  const [changesSavedAtom, setChangeSavedAtom] = useAtom(changesSaved)
  const [currentActiveProgram, setCurrentActiveProgramAtom] = useAtom(currentActiveProgramAtom)


  const [step, setStep] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const { handleGetTrainers, trainers } = useGetTrainers({ populate: true })
  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetActiveProgram, activeProgram, removeActiveProgram } = useGetActiveProgram()
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  const { goToFitnessViews } = useNavigateTo()

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!programs) {
        await handleGetPrograms().then((programs) => {
          const programsData = programs as ProgramPopulate[]
          handleGetActiveProgram(programsData)
        })
      }
      if (!trainers) {
        await handleGetTrainers()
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
    if (programs) {
      console.log('REFRESHING')
      await handleGetActiveProgram(programs)
      console.log('PROGRAMS REFRESHED',programs)
    }
  }

  const handlePopUpClose = () => {
    
    if(activeProgramAtom){
      setActiveProgramAtom(false)
      refreshData()
    }
    if(cancelProgramAtom){
      setCancelProgramAtom(false)
      setCurrentActiveProgramAtom(null)
      removeActiveProgram()
    }
    if(changesSavedAtom){
      setChangeSavedAtom(false)
      refreshData()
    }
  }

  useEffect(() => {
    setCurrentActiveProgramAtom(activeProgram)
  }, [activeProgram])


  return {
    step,
    setStep,
    refreshing,
    refreshData,
    programs,
    trainingIsolateds,
    trainers,
    loading,
    error,
    handlePopUpClose,
    activeProgram,
  }
}
