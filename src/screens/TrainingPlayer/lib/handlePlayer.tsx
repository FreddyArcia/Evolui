import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { ActionsPlayer, ItemActivated } from '../type'
import { handleBackwards, handleForward, handlePause, handlePlay } from './playerStateMachine';
import { Exercise, RoundTraining, TrainingStages } from '@Evolui/api/training/typeV2';


// Handle player function using the above case functions
export const handlePlayer = (

  action: ActionsPlayer,
  trainingState: { trainingStages: TrainingStages[]; rounds: RoundTraining[]; exercises: Exercise[]; currentExercise: Exercise; currentRound: RoundTraining; currentStage: TrainingStages; currentExerciseIndex: number; currentRoundIndex: number; currentStageIndex: number; } | null ,
  updateExerciseStatus: (exerciseIndex: number, roundIndex: number, stageIndex: number, is_done: boolean) => void,
  setIsTraining: (isTraining: boolean) => void,
  setTrainingState: (trainingState: [number, number, number]) => void
  ): Promise<{ initiateRest: boolean }> => {
  return new Promise(async (resolve) => {

    if (!trainingState) return { initiateRest: false };

    let result = { initiateRest: false };
    switch (action) {
      case 'play':
        result = handlePlay(setIsTraining);
        break;
      case 'pause':
        result = handlePause(setIsTraining);
        break;
      case 'forward':
        result = handleForward(trainingState, updateExerciseStatus, setTrainingState);
        break;
      case 'back':
        result = handleBackwards(trainingState, updateExerciseStatus, setTrainingState);
        break;
      default:
        result = { initiateRest: false };
    }

    return resolve(result);
   
  });
};
