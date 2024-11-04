import { SetTrainingState, TrainingStateProps } from '../type'
import { ResponseHandlePlayer } from '../../hook/useHandlePlayer'

export const handleForward = (
  trainingState: TrainingStateProps,
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void,
  setTrainingState: SetTrainingState
): ResponseHandlePlayer => {
  
  const {
    trainingStages,
    rounds,
    exercises,
    currentRound: curRnd,
    currentExerciseIndex: curExeIndx,
    currentRoundIndex: curRndIndx,
    currentStageIndex: curStgIndx,
  } = trainingState

  const isLastExercise = curExeIndx === exercises.length - 1
  const isLastRound = curRndIndx === rounds.length - 1
  const isLastStage = curStgIndx === trainingStages?.length! - 1

  let initiateRest = false
  let initiateRestType: 'short' | 'long' = 'short'

  const areAllSetsDone = (curRnd.sets_done || 0) + 1 >= curRnd.sets!

  if (isLastExercise) {
    initiateRest = true
    if (curRnd.sets_done! + 1 < curRnd.sets!) {
      curRnd.sets_done = (curRnd.sets_done || 0) + 1
      initiateRestType = 'long'
    }
  }

  if (!isLastExercise && !isLastRound && !isLastStage) {
    // Not last exercise, not last round, not last stage
    setTrainingState([curExeIndx + 1, curRndIndx, curStgIndx])
  } else if (!isLastExercise && !isLastRound && isLastStage) {
    // Not last exercise, not last round, last stage
    setTrainingState([curExeIndx + 1, curRndIndx, curStgIndx])
  } else if (!isLastExercise && isLastRound && !isLastStage) {
    // Not last exercise, last round, not last stage
    setTrainingState([curExeIndx + 1, curRndIndx, curStgIndx])
  } else if (!isLastExercise && isLastRound && isLastStage) {
    // Not last exercise, last round, last stage
    setTrainingState([curExeIndx + 1, curRndIndx, curStgIndx])
  } else if (isLastExercise && !isLastRound && !isLastStage) {
    // Last exercise, not last round, not last stage
    if (areAllSetsDone) {
      setTrainingState([0, curRndIndx + 1, curStgIndx])
      for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
        updateExerciseStatus(eIdx, curRndIndx, curStgIndx, true)
      }
    } else {
      setTrainingState([0, curRndIndx, curStgIndx])
    }
  } else if (isLastExercise && !isLastRound && isLastStage) {
    // Last exercise, not last round, last stage
    if (areAllSetsDone) {
      setTrainingState([0, curRndIndx + 1, curStgIndx])
      for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
        updateExerciseStatus(eIdx, curRndIndx, curStgIndx, true)
      }
    } else {
      setTrainingState([0, curRndIndx, curStgIndx])
    }
  } else if (isLastExercise && isLastRound && !isLastStage) {
    // Last exercise, last round, not last stage
    if (areAllSetsDone) {
      setTrainingState([0, 0, curStgIndx + 1])
      for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
        updateExerciseStatus(eIdx, curRndIndx, curStgIndx, true)
      }
    } else {
      setTrainingState([0, curRndIndx, curStgIndx])
    }
  } else if (isLastExercise && isLastRound && isLastStage) {
    // Last exercise, last round, last stage
    if (areAllSetsDone) {
      for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
        updateExerciseStatus(eIdx, curRndIndx, curStgIndx, true)
      }
      console.log('FINISHED')
    } else {
      setTrainingState([0, curRndIndx, curStgIndx])
    }
  } else {
    console.log('ALGUM ERRO ACONTECEU')
  }

  return { initiateRest, type: initiateRestType }
}
