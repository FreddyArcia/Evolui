import { ActionsPlayer } from '../type'
import { handlePause, handlePlay, handleForward, handleBackwards } from './actions'
import { SetTrainingState, TrainingStateProps } from './type'

// Handle player function using the above case functions
export const handlePlayer = (
  action: ActionsPlayer,
  trainingState: TrainingStateProps | null,
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void,
  setIsTraining: (isTraining: boolean) => void,
  setTrainingState: SetTrainingState
): Promise<{ initiateRest: boolean }> => {
  return new Promise(async (resolve) => {
    if (!trainingState) return { initiateRest: false }

    let result = { initiateRest: false }
    switch (action) {
      case 'play':
        result = handlePlay(setIsTraining)
        break
      case 'pause':
        result = handlePause(setIsTraining)
        break
      case 'forward':
        result = handleForward(trainingState, updateExerciseStatus, setTrainingState)
        break
      case 'back':
        result = handleBackwards(trainingState, updateExerciseStatus, setTrainingState)
        break
      default:
        result = { initiateRest: false }
    }

    return resolve(result)
  })
}
