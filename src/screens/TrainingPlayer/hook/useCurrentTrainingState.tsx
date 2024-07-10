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
  }
}
