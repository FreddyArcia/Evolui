import { SetTrainingState, TrainingStateProps } from "../type"

export const handleBackwards = (
    trainingState: TrainingStateProps,
    updateExerciseStatus: (
      exerciseIndex: number,
      roundIndex: number,
      stageIndex: number,
      is_done: boolean
    ) => void,
    setTrainingState: SetTrainingState
  ): { initiateRest: boolean } => {
    const {
      trainingStages,
      exercises,
      currentRound: curRnd,
      currentExerciseIndex: curExeIndx,
      currentRoundIndex: curRndIndx,
      currentStageIndex: curStgIndx,
    } = trainingState
  
    const isFirstExercise = curExeIndx === 0
    const isFirstRound = curRndIndx === 0
    const isFirstStage = curStgIndx === 0
  
    const isAnySetDone = curRnd.sets_done! > 0
  
    if (isFirstExercise && (curRnd.sets_done || 0) > 0) {
      curRnd.sets_done = (curRnd.sets_done || 0) - 1
    }
  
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
        setTrainingState([exercises.length - 1, curRndIndx - 1, curStgIndx])
        for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
          updateExerciseStatus(eIdx, curRndIndx - 1, curStgIndx, false)
        }
      }
    } else if (isFirstExercise && !isFirstRound && isFirstStage) {
      // First exercise, not First round, First stage
      if (isAnySetDone) {
        setTrainingState([exercises.length - 1, curRndIndx, curStgIndx])
      } else {
        setTrainingState([exercises.length - 1, curRndIndx - 1, curStgIndx])
        for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
          updateExerciseStatus(eIdx, curRndIndx - 1, curStgIndx, false)
        }
      }
    } else if (isFirstExercise && isFirstRound && !isFirstStage) {
      // First exercise, First round, not First stage
      console.log('First exercise, First round, not First stage, isAnySetDone ->', isAnySetDone)
      if (isAnySetDone) {
        setTrainingState([exercises.length - 1, curRndIndx, curStgIndx])
      } else {
        // Get the last stage, round, and exercise
        const lastStage = trainingStages[curStgIndx - 1]
        const lastRound = lastStage.rounds[lastStage.rounds.length - 1]
        // const lastExercise = lastRound.exercises[lastRound.exercises.length - 1];
  
        // Update training state
        if (lastRound.exercises) {
          setTrainingState([
            lastRound.exercises.length - 1,
            lastStage.rounds.length - 1,
            curStgIndx - 1,
          ])
  
          // Update status for each exercise in the last round
          for (let eIdx = 0; eIdx < lastRound.exercises.length; eIdx++) {
            updateExerciseStatus(eIdx, lastStage.rounds.length - 1, curStgIndx - 1, false)
          }
        }
      }
    } else if (isFirstExercise && isFirstRound && isFirstStage) {
      // First exercise, First round, First stage
      console.log('CHEGOU AO INICIO')
    } else {
      console.log('ALGUM ERRO ACONTECEU')
    }
  
    return { initiateRest: false }
  }