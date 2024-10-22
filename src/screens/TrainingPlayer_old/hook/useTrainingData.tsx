import { useMemo } from 'react'
import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { ItemActivated } from '../type'
import { TrainingStages } from '@Evolui/api/training/type'
import { useAtom } from 'jotai'
import { trainingStateAtom } from '@Evolui/store/training/trainingState'

export const categoryList: Array<string> = ['warm_ups', 'trainings', 'stretchings']

export const useTrainingData = (trainingData: TrainingStorePlayer) => {
  const [trainingIds] = useAtom(trainingStateAtom)
  const training_stages = useMemo(() => {
    const stages = trainingData.activeTraining?.training_stages
    if (!stages) {
      return []
    }
    const orderedStages = stages.sort((a, b) => {
      return categoryList.indexOf(a.category) - categoryList.indexOf(b.category)
    })
    return orderedStages
  }, [trainingData.activeTraining?.training_stages])

  const totalExercises = useMemo(() => {
    let total = 0
    training_stages.forEach((stage) => {
      stage.rounds.forEach((round) => {
        const exercisesPerRound = round.exercises ? round.exercises.length : 0
        const totalExercisesInRound = exercisesPerRound * round.sets
        total += totalExercisesInRound
      })
    })
    return total
  }, [training_stages])

  const completedExercises = useMemo(() => {
    let completed = 0

    training_stages.forEach((stage) => {
      stage.rounds.forEach((round) => {
        if (round.exercises && round.sets_done !== undefined) {
          round.exercises.forEach((exercise) => {
            if (exercise.is_done) {
              completed += (round.sets_done || 0) + 1
            }
          })
        }
      })
    })

    return completed
  }, [training_stages])

  const getItemActivated = (
    training_stages: TrainingStages[],
    trainingIds: [number, number, number]
  ): ItemActivated => {
    const [exerciseIndex, roundIndex, stageIndex] = trainingIds
    let itemData: ItemActivated = { round: undefined, exercise: undefined, category: '' }

    if (training_stages) {
      const stage = training_stages[stageIndex]
      const round = stage?.rounds[roundIndex]
      const exercise = round?.exercises?.[exerciseIndex]

      if (stage && round && exercise) {
        itemData = {
          round: round,
          exercise: exercise,
          category: stage.category,
        }
      }
    }
    // console.log("[itemdata] -> ", itemData);
    return itemData
  }

  const getNextItem = (
    training_stages: TrainingStages[],
    trainingIds: [number, number, number]
  ): ItemActivated | undefined => {
    let [exerciseIndex, roundIndex, stageIndex] = trainingIds

    const currentStage = training_stages[stageIndex]
    const currentRound = currentStage?.rounds[roundIndex]
    const nextExerciseIndex = exerciseIndex + 1

    if (currentRound && nextExerciseIndex < (currentRound.exercises?.length || 0)) {
      return getItemActivated(training_stages, [nextExerciseIndex, roundIndex, stageIndex])
    } else if (
      currentRound &&
      currentRound.sets_done !== undefined &&
      currentRound.sets_done + 1 < currentRound.sets
    ) {
      return getItemActivated(training_stages, [0, roundIndex, stageIndex])
    } else if (currentRound && roundIndex + 1 < currentStage.rounds.length) {
      return getItemActivated(training_stages, [0, roundIndex + 1, stageIndex])
    } else if (stageIndex + 1 < training_stages.length) {
      return getItemActivated(training_stages, [0, 0, stageIndex + 1])
    }

    // No more exercises (end of training)
    return undefined
  }

  const itemActivated = useMemo(() => {
    //console.log("CURRENT IDS", trainingIds);
    return getItemActivated(training_stages, trainingIds)
  }, [training_stages, trainingIds])

  const nextItem = useMemo(
    () => {
      
      const result = getNextItem(training_stages, trainingIds)
      console.log("NEXT    IDS", trainingIds, !result);
      return result
    },
    [training_stages, trainingIds]
  )

  const actualStage = training_stages[trainingIds[2]]

  return {
    training_stages,
    itemActivated,
    nextItem,
    totalExercises,
    completedExercises,
    trainingIds,
    actualStage,
  }
}
