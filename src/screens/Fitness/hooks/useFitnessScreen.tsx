import { useEffect, useState } from 'react'
import { useGetActiveProgram, useGetPrograms } from '@Evolui/hooks/api/programs'
import { useGetTrainingIsolateds } from '@Evolui/hooks/api/training-isolateds'
import { useGetTrainers } from '@Evolui/hooks/api/trainers/useGetTrainers'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useAtom } from 'jotai'
import { hasActiveProgram } from '@Evolui/store/fitness/hasActiveProgram'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { currentActiveProgramAtom } from '@Evolui/store/fitness/currentActiveProgram'
import { canceledProgram } from '@Evolui/store/fitness/canceledProgram'
import { changesSaved } from '@Evolui/store/fitness/changesSaved'

export const useFitnessScreen = () => {
  const [activeProgramAtom, setActiveProgramAtom] = useAtom(hasActiveProgram)
  const [cancelProgramAtom, setCancelProgramAtom] = useAtom(canceledProgram)
  const [changesSavedAtom, setChangeSavedAtom] = useAtom(changesSaved)
  const [, setCurrentActiveProgram] = useAtom(currentActiveProgramAtom)

  const [step, setStep] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)

  const { handleGetTrainers, trainers } = useGetTrainers({ populate: true })
  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })
  const { handleGetActiveProgram, activeProgram, removeActiveProgram, currentActiveProgram } =
    useGetActiveProgram()
  const { handleGetTrainingIsolateds, trainingIsolateds } = useGetTrainingIsolateds({
    populate: true,
  })

  const { goToFitnessViews } = useNavigateTo()

  const [resetScrollKey, setResetScrollKey] = useState(0);

  const fetchData = async () => {
    setLoading(true)
    setError(false)
    try {
      if (!programs) {
        await handleGetPrograms().then((programs) => {
          const programsData = programs as ProgramPopulate[]
          handleGetActiveProgram(programsData).finally(() => {
            setLoading(false)
            setRefreshing(false)
          })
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
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const refreshData = async () => {
    if (programs) {
      await handleGetActiveProgram(programs)
    }
  }

  const triggerScrollReset = () => {
    setResetScrollKey((prevKey) => prevKey + 1);
  };

  const handlePopUpClose = () => {
    if (activeProgramAtom) {
      setActiveProgramAtom(false)
      refreshData()
      triggerScrollReset();
    }
    if (cancelProgramAtom) {
      setCancelProgramAtom(false)
      setCurrentActiveProgram(null)
      removeActiveProgram()
    }
    if (changesSavedAtom) {
      setChangeSavedAtom(false)
      refreshData()
    }
  }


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
    currentActiveProgram,
    resetScrollKey
  }
}
