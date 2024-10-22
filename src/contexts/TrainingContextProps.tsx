import { SetData, StagesDataToPlayer } from '@Evolui/api/strapi/training-isolateds/type'
import React, { createContext, useState, ReactNode, useMemo } from 'react'

export interface StagesDataStorePlayer {
  activeTraining: { training_stages?: StagesDataToPlayer | null } | null
  generalData?: { Name: string; uuid: string, weeks: string, days: string } | null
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

      const stages = [
        prevState.activeTraining.training_stages.warm_up && {
          id: 1,
          rounds: [...prevState.activeTraining.training_stages.warm_up],
          category: 'warm_ups',
        },
        {
          id: 2,
          rounds: [...prevState.activeTraining.training_stages.main_training],
          category: 'trainings',
        },
        prevState.activeTraining.training_stages.stretche && {
          id: 3,
          rounds: [...prevState.activeTraining.training_stages.stretche],
          category: 'stretchings',
        },
      ]

      const validStages = stages.filter(Boolean) as {
        id: number
        rounds: Partial<SetData>[]
        category: string
      }[]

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

      return {
        ...prevState,
        activeTraining: {
          ...prevState.activeTraining,
          training_stages: {
            ...prevState.activeTraining.training_stages,
            main_training:
              updatedStages[1]?.rounds || prevState.activeTraining.training_stages.main_training,
            warm_up: updatedStages[0]?.rounds || prevState.activeTraining.training_stages.warm_up,
            stretche: updatedStages[2]?.rounds || prevState.activeTraining.training_stages.stretche,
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
