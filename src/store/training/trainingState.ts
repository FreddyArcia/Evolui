import { atom, useAtom } from 'jotai';
import { useCallback } from 'react';

type ExerciseIndex = number;
type RoundIndex = number;
type StageIndex = number;
type ExerciseId = number;
type RoundId = number;
type StageId = number;
type AlternativeId = number;

export const trainingStateAtom = atom<[ExerciseIndex, RoundIndex, StageIndex]>([0, 0, 0]);
export const trainingStateIDsAtom = atom<[AlternativeId, ExerciseId, RoundId, StageId]>([0, 0, 0, 0]);
export const isTrainingStateAtom = atom(false);


// Training Reset
export const useResetTrainingState = () => {
    const [, setTrainingState] = useAtom(trainingStateAtom);
    const [, setTrainingIDsState] = useAtom(trainingStateIDsAtom);
    const [, setIsTrainingStateAtom] = useAtom(isTrainingStateAtom);
  
    return useCallback(() => {
      setTrainingState([0, 0, 0]);
      setTrainingIDsState([0, 0, 0, 0]);
      setIsTrainingStateAtom(false);
    }, [setTrainingState]);
  };
  

// // Training setters
// export const useUpdateExerciseIndex = () => {
//   const [, setTrainingState] = useAtom(trainingStateAtom);

//   return useCallback((newExerciseIndex: ExerciseIndex) => {
//     setTrainingState((prev) => [newExerciseIndex, prev[1], prev[2]]);
//   }, [setTrainingState]);
// };

// export const useUpdateRoundIndex = () => {
//   const [, setTrainingState] = useAtom(trainingStateAtom);

//   return useCallback((newRoundIndex: RoundIndex) => {
//     setTrainingState((prev) => [prev[0], newRoundIndex, prev[2]]);
//   }, [setTrainingState]);
// };

// export const useUpdateStageIndex = () => {
//   const [, setTrainingState] = useAtom(trainingStateAtom);

//   return useCallback((newStageIndex: StageIndex) => {
//     setTrainingState((prev) => [prev[0], prev[1], newStageIndex]);
//   }, [setTrainingState]);
// };


// Training getters
export const useGetExerciseIndex = (): ExerciseIndex => {
    const [trainingState] = useAtom(trainingStateAtom);
    return trainingState[0];
  };
  
  export const useGetRoundIndex = (): RoundIndex => {
    const [trainingState] = useAtom(trainingStateAtom);
    return trainingState[1];
  };
  
  export const useGetStageIndex = (): StageIndex => {
    const [trainingState] = useAtom(trainingStateAtom);
    return trainingState[2];
  };