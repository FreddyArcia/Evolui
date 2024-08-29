import { SetTrainingState, TrainingStateProps } from '../type'
import { ResponseHandlePlayer } from '../../hook/useHandlePlayer'

export const handleBackwards = (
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
    exercises,
    currentRound: curRnd,
    currentExerciseIndex: curExeIndx,
    currentRoundIndex: curRndIndx,
    currentStageIndex: curStgIndx,
    previousStage,
    previousRound,
  } = trainingState

  const isFirstExercise = curExeIndx === 0
  const isFirstRound = curRndIndx === 0
  const isFirstStage = curStgIndx === 0

  const isAnySetDone = curRnd.sets_done! > 0

  if (isFirstExercise && (curRnd.sets_done || 0) > 0) {
    curRnd.sets_done = (curRnd.sets_done || 0) - 1
  }

  console.log("curExeIndx, curRndIndx, curStgIndx", [curExeIndx, curRndIndx, curStgIndx])

  if (!isFirstExercise && !isFirstRound && !isFirstStage) {
    // Not First exercise, not First round, not First stage
    setTrainingState([curExeIndx - 1, curRndIndx, curStgIndx])
  } else if (!isFirstExercise && !isFirstRound && isFirstStage) {
    // Not First exercise, not First round, First stage
    setTrainingState([curExeIndx - 1, curRndIndx, curStgIndx])
  } else if (!isFirstExercise && isFirstRound && !isFirstStage) {
    // Not First exercise, First round, not First stage
    setTrainingState([curExeIndx - 1, curRndIndx, curStgIndx])
  } else if (!isFirstExercise && isFirstRound && isFirstStage) {
    // Not First exercise, First round, First stage
    setTrainingState([curExeIndx - 1, curRndIndx, curStgIndx])
  } else if (isFirstExercise && !isFirstRound && !isFirstStage) {
    // First exercise, not First round, not First stage
    if (isAnySetDone) {
      setTrainingState([exercises.length - 1, curRndIndx, curStgIndx])
    } else {
      setTrainingState([previousRound.exercises?.length! - 1, curRndIndx - 1, curStgIndx])
      for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
        updateExerciseStatus(eIdx, curRndIndx - 1, curStgIndx, false)
      }
    }
  } else if (isFirstExercise && !isFirstRound && isFirstStage) {
    // First exercise, not First round, First stage
    if (isAnySetDone) {
      setTrainingState([exercises.length - 1, curRndIndx, curStgIndx])
    } else {
      setTrainingState([previousRound.exercises?.length! - 1, curRndIndx - 1, curStgIndx])
      for (let eIdx = 0; eIdx < previousRound.exercises?.length!; eIdx++) {
        updateExerciseStatus(eIdx, curRndIndx - 1, curStgIndx, false)
      }
    }
  } else if (isFirstExercise && isFirstRound && !isFirstStage) {
    // First exercise, First round, not First stage
    if (isAnySetDone) {
      setTrainingState([exercises.length - 1, curRndIndx, curStgIndx])
    } else {
      // Get the last stage, round, and exercise

      const lastRound = previousStage.rounds[previousStage.rounds.length - 1]

      // Update training state
      if (lastRound.exercises) {
        setTrainingState([
          lastRound.exercises.length - 1,
          previousStage.rounds.length - 1,
          curStgIndx - 1,
        ])

        // Update status for each exercise in the last round
        for (let eIdx = 0; eIdx < lastRound.exercises.length; eIdx++) {
          updateExerciseStatus(eIdx, previousStage.rounds.length - 1, curStgIndx - 1, false)
        }
      }
    }
  } else if (isFirstExercise && isFirstRound && isFirstStage) {
    // First exercise, First round, First stage
    console.log('ESTOU NO INICIO')
  } else {
    console.log('ALGUM ERRO ACONTECEU')
  }

  return { initiateRest: false, type: 'short' }
}
