import { StagesDataToPlayer, TraIsoAttributes } from '@Evolui/api/strapi/training-isolateds/type'
import { TrainingData, TrainingStages, Exercise } from '@Evolui/api/training/type'
import React, { createContext, useState, ReactNode, useMemo } from 'react'

export interface TrainingStorePlayer {
  activeTraining: { training_stages?: TrainingStages[] | null } | null
  generalData?: TrainingData | null
  formattedTime?: string
}

export interface StagesDataStorePlayer {
  activeTraining: { training_stages?: StagesDataToPlayer | null } | null
  // generalData?: Partial<TraIsoAttributes> | null
  generalData?: {Name: string, uuid: string} | null
  formattedTime?: string
}

export interface TrainingContextProps {
  stagesData: StagesDataStorePlayer
  setStagesData: (data: StagesDataStorePlayer) => void

  trainingData: TrainingStorePlayer
  setTrainingData: (data: TrainingStorePlayer) => void
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void
}

const defaultTrainingContext: TrainingContextProps = {
  stagesData: { activeTraining: null, generalData: null },
  setStagesData: () => {},

  trainingData: { activeTraining: null, generalData: null },
  setTrainingData: () => {},
  updateExerciseStatus: () => {},
}

export const TrainingContext = createContext<TrainingContextProps>(defaultTrainingContext)

export const TrainingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [trainingData, setTrainingData] = useState<TrainingStorePlayer>({
    activeTraining: {},
    generalData: null,
  })
  const [stagesData, setStagesData] = useState<StagesDataStorePlayer>({
    activeTraining: {},
    generalData: null,
  })

  const updateExerciseStatus = (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => {
    setTrainingData((prevState) => {
      if (!prevState.activeTraining?.training_stages) return prevState

      const updatedStages = prevState.activeTraining.training_stages.map((stage, sIdx) => {
        if (sIdx !== stageIndex) return stage

        const updatedRounds = stage.rounds.map((round, rIdx) => {
          if (rIdx !== roundIndex) return round

          const updatedExercises = round.exercises?.map((exercise, eIdx) => {
            if (eIdx !== exerciseIndex) return exercise
            return { ...exercise, is_done }
          })

          return { ...round, exercises: updatedExercises }
        })

        return { ...stage, rounds: updatedRounds }
      })

      return {
        ...prevState,
        activeTraining: {
          ...prevState.activeTraining,
          training_stages: updatedStages,
        },
      }
    })
  }

  const value = useMemo(
    () => ({
      stagesData,
      setStagesData,
      trainingData,
      setTrainingData,
      updateExerciseStatus,
    }),
    [trainingData, stagesData]
  )

  return <TrainingContext.Provider value={value}>{children}</TrainingContext.Provider>
}
