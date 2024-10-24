import { SetData, StagesDataToPlayer } from '@Evolui/api/strapi/training-isolateds/type'
import {
  stagesTraductorToPlayer,
  stagesTraductorToStore,
} from '@Evolui/lib/stagesTraductorToPlayer'
import React, { createContext, useState, ReactNode, useMemo } from 'react'

export interface GeneralDataPlayer {
  Name: string
  weeks: string
  days: string
  program_uuid: string | null
  training_uuid: string
}

export interface StagesDataStorePlayer {
  activeTraining: { training_stages?: StagesDataToPlayer | null } | null
  generalData?: GeneralDataPlayer | null
  formattedTime?: string
}

export interface TrainingContextProps {
  stagesData: StagesDataStorePlayer
  setStagesData: (data: StagesDataStorePlayer) => void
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
  updateExerciseStatus: () => {},
}

export const TrainingContext = createContext<TrainingContextProps>(defaultTrainingContext)

export const TrainingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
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
    setStagesData((prevState) => {
      if (!prevState.activeTraining?.training_stages) return prevState
      const { validStages } = stagesTraductorToPlayer(prevState)

      const updatedStages = validStages.map((stage, sIdx) => {
        if (sIdx !== stageIndex) return stage

        const updatedRounds = stage?.rounds.map((round, rIdx) => {
          if (rIdx !== roundIndex) return round

          const updatedExercises = round.Exercise?.map((exercise, eIdx) => {
            if (eIdx !== exerciseIndex) return exercise
            return { ...exercise, is_done: is_done }
          })

          return { ...round, exercises: updatedExercises }
        })

        return { ...stage, rounds: updatedRounds }
      })
      const { objStages } = stagesTraductorToStore(updatedStages)
      return {
        ...prevState,
        activeTraining: {
          ...prevState.activeTraining,
          training_stages: {
            ...prevState.activeTraining.training_stages,
            ...objStages,
          },
        },
      }
    })
  }

  const value = useMemo(
    () => ({
      stagesData,
      setStagesData,
      updateExerciseStatus,
    }),
    [stagesData]
  )

  return <TrainingContext.Provider value={value}>{children}</TrainingContext.Provider>
}
