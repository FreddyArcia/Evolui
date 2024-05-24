import { TrainingStageType } from "@Evolui/api/training/type"

export type ActionsPlayer = 'pause' | 'play' | 'back' | 'forward'
export type CategoryPlayer = 'warm_ups' | 'trainings' | 'stretchings'
export interface ItemActivated {
  data?: TrainingStageType | null
  category?: CategoryPlayer | null
}