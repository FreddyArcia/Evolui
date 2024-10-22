import { StagesDataStorePlayer, TrainingStorePlayer } from '@Evolui/contexts'
import { ActionsPlayer } from '../type'
import { Dispatch, SetStateAction } from 'react'
import { ExCounterType } from '@Evolui/store/training/egerciciosCounter'
export type ActionsPlayerOnCallBackType = 'open' | 'close' | 'exercise-aditional_info' | 'exercise-alternatives'
export type ActionsPlayerVariants = 'listPlayer' | 'itemPlayer' | 'smallList' | 'simpleList'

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
  onCallBack: (type: ActionsPlayerOnCallBackType) => void
  variant: ActionsPlayerVariants
  handleReset: () => void
  stagesData: StagesDataStorePlayer
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void
}
