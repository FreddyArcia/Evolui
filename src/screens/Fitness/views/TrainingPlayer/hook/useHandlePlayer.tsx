import { useAtom } from 'jotai'
import { ActionsPlayer } from '../type'
import { handlePause, handlePlay, handleForward, handleBackwards } from '../lib/actions'
import {  TrainingStateProps } from '../lib/type'
import { ExCounterType } from '@Evolui/store/training/egerciciosCounter'
import { trainingStateAtom } from '@Evolui/store/training'
import { Dispatch, SetStateAction } from 'react'

export type ResponseHandlePlayer = { initiateRest: boolean; type: 'short' | 'long' }

export const useHandlePlayer = (
  trainingState: TrainingStateProps | null,
  updateExerciseStatus: (
    exerciseIndex: number,
    roundIndex: number,
    stageIndex: number,
    is_done: boolean
  ) => void,
  setIsTraining: (isTraining: boolean) => void,
  setExCounterType: Dispatch<SetStateAction<ExCounterType>>
) => {
  const [, setTrainingState] = useAtom(trainingStateAtom)

  const handleAction = (action: ActionsPlayer): Promise<ResponseHandlePlayer> => {
    return new Promise(async (resolve) => {
      if (!trainingState) return { initiateRest: false }

      let result = { initiateRest: false, type: 'short' }
      switch (action) {
        case 'play':
          setExCounterType((prev) => ({
            ...prev,
            trainingIsPlay: true,
          }))
          result = handlePlay(setIsTraining)
          break
        case 'pause':
          setExCounterType((prev) => ({
            ...prev,
            trainingIsPlay: false,
          }))
          result = handlePause(setIsTraining)
          break
        case 'forward':
          setExCounterType((prev) => ({
            ...prev,
            finished: prev.finished < prev.toDo ? prev.finished + 1 : prev.finished,
          }))
          console.log("trainingState BEFORE FORWARD: ", trainingState);
          result = handleForward(trainingState, updateExerciseStatus, setTrainingState)
          console.log("trainingState AFTER FORWARD: ", trainingState);
          console.log("result AFTER FORWARD: ", result);

          break
        case 'forward-rest':
          setExCounterType((prev) => ({
            ...prev,
            restTime: 0,
            isResting: false,
          }))
          break
        case 'back':
          setExCounterType((prev) => ({
            ...prev,
            finished: prev.finished > 0 ? prev.finished - 1 : prev.finished,
          }))
          result = handleBackwards(trainingState, updateExerciseStatus, setTrainingState)
          break
        case 'back-rest':
          setExCounterType((prev) => ({
            ...prev,
            finished: prev.finished > 0 ? prev.finished - 1 : prev.finished,
            restTime: 0,
            isResting: false,
          }))
          result = handleBackwards(trainingState, updateExerciseStatus, setTrainingState)
          break
        default:
          result = { initiateRest: false, type: 'short' }
      }
      return resolve(result as ResponseHandlePlayer)
    })
  }

  return { handleAction }
}
