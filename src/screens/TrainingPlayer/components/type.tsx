import { TrainingStorePlayer } from '@Evolui/contexts'
import { ActionsPlayer } from '../type'
import { Dispatch, SetStateAction } from 'react'
import { ExCounterType } from '@Evolui/store/training/egerciciosCounter'
type OnCallBackType = 'open' | 'close'
export type ActionsPlayerVariants = 'listPlayer' | 'itemPlayer'

export interface CommandsPlayerProps {
  exCounterType: ExCounterType
  variant: ActionsPlayerVariants
  handlePlayer: (action: ActionsPlayer) => void
  handleReset: () => void
  toAlternatives: () => void
  toAdditionalInfo: () => void
}
export interface ActionsPlayerCommandsProps {
  exCounterType: ExCounterType
  setExCounterType: Dispatch<SetStateAction<ExCounterType>>
  onCallBack: (type: OnCallBackType) => void
  variant: ActionsPlayerVariants
  handleReset: () => void
  trainingData: TrainingStorePlayer
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void
}
