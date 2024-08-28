import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import {
  useGetExerciseIndex,
  useGetRoundIndex,
  useGetStageIndex,
} from '@Evolui/store/training/trainingState'
import { TrainingStateProps } from '../lib/type'

export const useCurrentTrainingState = (
  trainingData: TrainingStorePlayer
): TrainingStateProps | null => {
  const currentExerciseIndex = useGetExerciseIndex()
  const currentRoundIndex = useGetRoundIndex()
  const currentStageIndex = useGetStageIndex()

  const trainingStages = trainingData.activeTraining?.training_stages
  if (!trainingStages) return null

  const currentStage = trainingStages[currentStageIndex]
  if (!currentStage) return null

  const rounds = currentStage.rounds
  const currentRound = rounds[currentRoundIndex]
  if (!currentRound) return null

  const exercises = currentRound.exercises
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
