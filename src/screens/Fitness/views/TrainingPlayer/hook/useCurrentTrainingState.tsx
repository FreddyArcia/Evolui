import { StagesDataStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import {
  useGetExerciseIndex,
  useGetRoundIndex,
  useGetStageIndex,
} from '@Evolui/store/training/trainingState'
import { TrainingStateProps } from '../lib/type'
import { useEffect, useMemo, useState } from 'react'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { categoryList } from './useTrainingPlayerData'

export const useCurrentTrainingState = (
  stagesData: StagesDataStorePlayer
): TrainingStateProps | null => {
  const currentExerciseIndex = useGetExerciseIndex()
  const currentRoundIndex = useGetRoundIndex()
  const currentStageIndex = useGetStageIndex()

  const trainingStages = useMemo(() => {
    const training_stages = stagesData?.activeTraining?.training_stages

    if (!training_stages || !training_stages.main_training) {
      return null
    }

    const stages = [
      training_stages.warm_up && {
        id: 1,
        rounds: [...training_stages.warm_up],
        category: 'warm_ups',
      },
      { id: 2, rounds: [...training_stages.main_training], category: 'trainings' },
      training_stages.stretche && {
        id: 3,
        rounds: [...training_stages.stretche],
        category: 'stretchings',
      },
    ]

    // Filtramos los valores undefined o null
    const validStages = stages.filter(Boolean) as {
      id: number
      rounds: Partial<SetData>[]
      category: string
    }[]

    const orderedStages = validStages.sort((a, b) => {
      return categoryList.indexOf(a.category) - categoryList.indexOf(b.category)
    })

    return orderedStages
  }, [stagesData.activeTraining?.training_stages])

  if (!trainingStages) return null

  const currentStage = trainingStages![currentStageIndex]
  if (!currentStage) return null

  const rounds = currentStage.rounds
  const currentRound = rounds[currentRoundIndex]
  if (!currentRound) return null

  const exercises = currentRound.Exercise
  if (!exercises) return null

  const currentExercise = exercises[currentExerciseIndex]
  if (!currentExercise) return null

  // Helper function to safely get next or previous item in an array
  const getNextItem = <T,>(array: T[], index: number): T  => {
    return index < array.length - 1 ? array[index + 1] : array[array.length - 1]
  }

  const getPreviousItem = <T,>(array: T[], index: number): T => {
    return index > 0 ? array[index - 1] : array[0]
  }

  // Calculate previous, current, and next exercise
  const previousExercise = getPreviousItem(exercises, currentExerciseIndex)
  const nextExercise = getNextItem(exercises, currentExerciseIndex)

  // Calculate previous, current, and next round
  const previousRound = getPreviousItem(rounds, currentRoundIndex)
  const nextRound = getNextItem(rounds, currentRoundIndex)

  // Calculate previous, current, and next stage
  const previousStage = getPreviousItem(trainingStages, currentStageIndex)
  const nextStage = getNextItem(trainingStages, currentStageIndex)

  return {
    trainingStages,
    rounds,
    exercises,
    currentExercise,
    currentRound,
    currentStage,
    currentExerciseIndex,
    currentRoundIndex,
    currentStageIndex,
    previousExercise,
    nextExercise,
    previousRound,
    nextRound,
    previousStage,
    nextStage,
  }
}
