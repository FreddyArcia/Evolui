import { Exercise, RoundTraining, TrainingStages } from "@Evolui/api/training/typeV2";

export const handlePlay = (playTraining:(isTraining: boolean) => void): { initiateRest: boolean }  => {
    playTraining(true);
    return { initiateRest: false};
};
  
export const handlePause = (playTraining:(isTraining: boolean) => void): { initiateRest: boolean }  => {
    playTraining(false);
    return { initiateRest: false};
};
  
export const handleForward = (
    trainingState: { trainingStages: TrainingStages[]; rounds: RoundTraining[]; exercises: Exercise[]; currentExercise: Exercise; currentRound: RoundTraining; currentStage: TrainingStages; currentExerciseIndex: number; currentRoundIndex: number; currentStageIndex: number; }, 
    updateExerciseStatus: (exerciseIndex: number, roundIndex: number, stageIndex: number, is_done: boolean) => void, 
    setTrainingState: (trainingState: [number, number, number]) => void
    ): { initiateRest: boolean }  => {

    const {
        trainingStages,
        rounds,
        exercises,
        currentExercise,
        currentRound,
        currentStage,
        currentExerciseIndex,
        currentRoundIndex,
        currentStageIndex
    } = trainingState;

    const isLastExercise = currentExerciseIndex === exercises.length - 1;
    const isLastRound = currentRoundIndex === rounds.length - 1;
    const isLastStage = currentStageIndex === trainingStages.length - 1;

    let initiateRest = false;

    const areAllSetsDone = (currentRound.sets_done || 0) + 1 >= currentRound.sets;

    if (isLastExercise &&  currentRound.sets_done! +1 < currentRound.sets) {
        currentRound.sets_done = (currentRound.sets_done || 0) + 1;
        initiateRest = false;
    }

    if (!isLastExercise && !isLastRound && !isLastStage) {
        // Not last exercise, not last round, not last stage
        setTrainingState([currentExerciseIndex + 1, currentRoundIndex, currentStageIndex])
        return { initiateRest};

    } else if (!isLastExercise && !isLastRound && isLastStage) {
        // Not last exercise, not last round, last stage
        setTrainingState([currentExerciseIndex + 1, currentRoundIndex, currentStageIndex])
        return { initiateRest};

    } else if (!isLastExercise && isLastRound && !isLastStage) {
        // Not last exercise, last round, not last stage
        setTrainingState([currentExerciseIndex + 1, currentRoundIndex, currentStageIndex])
        return { initiateRest};

    } else if (!isLastExercise && isLastRound && isLastStage) {
        // Not last exercise, last round, last stage
        setTrainingState([currentExerciseIndex + 1, currentRoundIndex, currentStageIndex])
        return { initiateRest};

    } else if (isLastExercise && !isLastRound && !isLastStage) {
        // Last exercise, not last round, not last stage
        if (areAllSetsDone){
            setTrainingState([0, currentRoundIndex + 1, currentStageIndex])
            for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
                updateExerciseStatus(eIdx, currentRoundIndex, currentStageIndex, true);
            }
            return { initiateRest };
        } else {
            setTrainingState([0, currentRoundIndex, currentStageIndex])
            return { initiateRest };
        }

    } else if (isLastExercise && !isLastRound && isLastStage) {
        // Last exercise, not last round, last stage
        if (areAllSetsDone){
            setTrainingState([0, currentRoundIndex + 1, currentStageIndex])
            for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
                updateExerciseStatus(eIdx, currentRoundIndex, currentStageIndex, true);
            }        
            return { initiateRest };
        } else {
            setTrainingState([0, currentRoundIndex, currentStageIndex])
            return { initiateRest };
        }
    
    } else if (isLastExercise && isLastRound && !isLastStage) {
        // Last exercise, last round, not last stage
        if (areAllSetsDone){
            setTrainingState([0, 0, currentStageIndex+1])
            for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
                updateExerciseStatus(eIdx, currentRoundIndex, currentStageIndex, true);
            }
            return { initiateRest };      
        } else {
            setTrainingState([0, currentRoundIndex, currentStageIndex])
            return { initiateRest };
        }

    } else if (isLastExercise && isLastRound && isLastStage) {
        // Last exercise, last round, last stage
        for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
            updateExerciseStatus(eIdx, currentRoundIndex, currentStageIndex, true);
        }       
        console.log("FINISHED")
        return { initiateRest };
    } else {
        console.log("ALGUM ERRO ACONTECEU")
        return { initiateRest};
    }

};
  

export const handleBackwards = (
    trainingState: { trainingStages: TrainingStages[]; rounds: RoundTraining[]; exercises: Exercise[]; currentExercise: Exercise; currentRound: RoundTraining; currentStage: TrainingStages; currentExerciseIndex: number; currentRoundIndex: number; currentStageIndex: number; }, 
    updateExerciseStatus: (exerciseIndex: number, roundIndex: number, stageIndex: number, is_done: boolean) => void, 
    setTrainingState: (trainingState: [number, number, number]) => void
    ): { initiateRest: boolean }  => {

    const {
        trainingStages,
        rounds,
        exercises,
        currentExercise,
        currentRound,
        currentStage,
        currentExerciseIndex,
        currentRoundIndex,
        currentStageIndex
    } = trainingState;

    const isFirstExercise = currentExerciseIndex === 0;
    const isFirstRound = currentRoundIndex === 0;
    const isFirstStage = currentStageIndex === 0;

    const isAnySetDone = currentRound.sets_done! > 0;

    if (isFirstExercise && (currentRound.sets_done || 0) > 0) {
        currentRound.sets_done = (currentRound.sets_done || 0) - 1;
    }


    if (!isFirstExercise && !isFirstRound && !isFirstStage) {
        // Not First exercise, not First round, not First stage
        setTrainingState([currentExerciseIndex - 1, currentRoundIndex, currentStageIndex])

    } else if (!isFirstExercise && !isFirstRound && isFirstStage) {
        // Not First exercise, not First round, First stage
        setTrainingState([currentExerciseIndex - 1, currentRoundIndex, currentStageIndex])

    } else if (!isFirstExercise && isFirstRound && !isFirstStage) {
        // Not First exercise, First round, not First stage
        setTrainingState([currentExerciseIndex - 1, currentRoundIndex, currentStageIndex])

    } else if (!isFirstExercise && isFirstRound && isFirstStage) {
        // Not First exercise, First round, First stage
        setTrainingState([currentExerciseIndex - 1, currentRoundIndex, currentStageIndex])

    } else if (isFirstExercise && !isFirstRound && !isFirstStage) {
        // First exercise, not First round, not First stage
        if (isAnySetDone){     
            setTrainingState([exercises.length - 1, currentRoundIndex, currentStageIndex])
        } else {
            setTrainingState([exercises.length - 1, currentRoundIndex - 1, currentStageIndex])
            for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
                updateExerciseStatus(eIdx, currentRoundIndex - 1, currentStageIndex, false);
            }
        }
    } else if (isFirstExercise && !isFirstRound && isFirstStage) {
        // First exercise, not First round, First stage
        if (isAnySetDone){     
            setTrainingState([exercises.length - 1, currentRoundIndex, currentStageIndex])
        } else {
            setTrainingState([exercises.length - 1, currentRoundIndex - 1, currentStageIndex])
            for (let eIdx = 0; eIdx < exercises.length; eIdx++) {
                updateExerciseStatus(eIdx, currentRoundIndex - 1, currentStageIndex, false);
            }
        }
    } else if (isFirstExercise && isFirstRound && !isFirstStage) {
        // First exercise, First round, not First stage
        console.log("First exercise, First round, not First stage, isAnySetDone ->", isAnySetDone)
        if (isAnySetDone){     
            setTrainingState([exercises.length - 1, currentRoundIndex, currentStageIndex])
        } else {
            // Get the last stage, round, and exercise
            const lastStage = trainingStages[currentStageIndex - 1];
            const lastRound = lastStage.rounds[lastStage.rounds.length - 1];
            // const lastExercise = lastRound.exercises[lastRound.exercises.length - 1];

            // Update training state
            if (lastRound.exercises) {

                setTrainingState([lastRound.exercises.length - 1, lastStage.rounds.length - 1, currentStageIndex - 1]);
    
                // Update status for each exercise in the last round
                for (let eIdx = 0; eIdx < lastRound.exercises.length; eIdx++) {
                    updateExerciseStatus(eIdx, lastStage.rounds.length - 1, currentStageIndex - 1, false);
                }
            }
        }

    } else if (isFirstExercise && isFirstRound && isFirstStage) {
        // First exercise, First round, First stage
        console.log("CHEGOU AO INICIO")

    } else {
        console.log("ALGUM ERRO ACONTECEU")
    }


    return { initiateRest: false };
};