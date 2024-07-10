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
}

export type SetTrainingState = (trainingState: [number, number, number]) => void