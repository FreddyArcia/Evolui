import { ExercisesData } from '@Evolui/api/strapi/exercises/type'
import { ExerciseItem, SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { Exercise, RoundTraining } from '@Evolui/api/training/type'

export type TrainingStages = Array<TrainingStage> | null

export type TrainingStage = {
  id: number
  rounds: Partial<SetData>[]
  category: string
}

export interface TrainingStateProps {
  trainingStages: TrainingStage[]
  rounds: Partial<SetData>[]
  exercises: Array<ExercisesData & { Alternative: Array<ExercisesData> | [] }>
  currentExercise: ExercisesData
  currentRound: Partial<SetData>
  currentStage: TrainingStage
  currentExerciseIndex: number
  currentRoundIndex: number
  currentStageIndex: number
  previousExercise: ExerciseItem
  nextExercise: ExerciseItem
  previousRound: Partial<SetData>
  nextRound: Partial<SetData>
  previousStage: TrainingStage
  nextStage: TrainingStage
}

export type SetTrainingState = (trainingState: [number, number, number]) => void
