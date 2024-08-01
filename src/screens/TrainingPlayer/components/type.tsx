import { TrainingStorePlayer } from '@Evolui/contexts'
import { ActionsPlayer } from '../type'
import { Dispatch, SetStateAction } from 'react'
type OnCallBackType = 'open' | 'close'
export type ActionsPlayerVariants = 'listPlayer' | 'itemPlayer'

export interface CommandsPlayerProps {
  variant: ActionsPlayerVariants
  isPlay: boolean
  handlePlayer: (action: ActionsPlayer) => void
  isResting: boolean
  handleReset: () => void
  toAlternatives: () => void
  toAdditionalInfo: () => void
  restTime?: number
}
export interface ActionsPlayerCommandsProps {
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
  setCallBackRestTime?: Dispatch<SetStateAction<number>>
}
