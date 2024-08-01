import { Exercise, RoundTraining } from "@Evolui/api/training/type"

export type ActionsPlayer = 'pause' | 'play' | 'back' | 'forward'
export type CategoryPlayer = 'warm_ups' | 'trainings' | 'stretchings'
export interface ItemActivated {
  round: RoundTraining | undefined
  exercise: Exercise | undefined
  category: string
}
export interface NextItem {
  nxRound: RoundTraining | undefined
  nxExercise: Exercise | undefined
  nxCategory: string
}


