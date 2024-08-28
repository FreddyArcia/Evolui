import { Exercise, RoundTraining, TrainingStages } from '@Evolui/api/training/type'

export interface TrainingStateProps {
  trainingStages: TrainingStages[]
  rounds: RoundTraining[]
  exercises: Exercise[]
  currentExercise: Exercise
  currentRound: RoundTraining
  currentStage: TrainingStages
  currentExerciseIndex: number
  currentRoundIndex: number
  currentStageIndex: number
  previousExercise: Exercise
  nextExercise: Exercise
  previousRound: RoundTraining
  nextRound: RoundTraining
  previousStage: TrainingStages
  nextStage: TrainingStages
}

export type SetTrainingState = (trainingState: [number, number, number]) => void
