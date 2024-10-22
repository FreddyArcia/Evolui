import { useMemo } from 'react'
import { StagesDataStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { useAtom } from 'jotai'
import { trainingStateAtom } from '@Evolui/store/training/trainingState'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { ExercisesData } from '@Evolui/api/strapi/exercises/type'
import { TrainingStages } from '../lib/type'

export const categoryList: Array<string> = ['warm_ups', 'trainings', 'stretchings']

export interface ItemActivated {
  round?: Partial<SetData>
  exercise?: ExercisesData & { Alternative: Array<ExercisesData> | [] }
  altExercise: Array<ExercisesData & { is_selected: boolean }> | []
  category: string
}
export const useTrainingData = (stagesData: StagesDataStorePlayer) => {
  const [trainingIds] = useAtom(trainingStateAtom)

  const training_stages = useMemo(() => {
    const training_stages = stagesData?.activeTraining?.training_stages

    if (!training_stages || !training_stages.main_training) {
      return null
    }

    const stages = [
      training_stages.warm_up && {
        id: 1,
        rounds: training_stages.warm_up,
        category: 'warm_ups',
      },
      {
        id: 2,
        rounds: training_stages.main_training,
        category: 'trainings',
      },
      training_stages.stretche && {
        id: 3,
        rounds: training_stages.stretche,
        category: 'stretchings',
      },
    ]

    // Filtramos los valores undefined o null
    const validStages = stages.filter(Boolean) as {
      id: number
      rounds: Partial<SetData>[]
      category: string
    }[]

    const orderedStages = validStages.sort((a, b) => {
      return categoryList.indexOf(a.category) - categoryList.indexOf(b.category)
    })
    console.log('[1] [training_stages]', orderedStages)
    return orderedStages
  }, [stagesData.activeTraining])

  const totalExercises = useMemo(() => {
    
    let total = 0
    training_stages?.map((stage) => {
      stage?.rounds.map((round) => {
        const exercisesPerRound = round.Exercise ? round.Exercise.length : 0
        const totalExercisesInRound = exercisesPerRound * (round.sets ?? 1)
        total += totalExercisesInRound
      })
    })

    console.log('[2] [totalExercises]', total)
    return total
  }, [training_stages])

  const completedExercises = useMemo(() => {
    let completed = 0

    training_stages?.map((stage) => {
      stage?.rounds.map((round) => {
        if (round.Exercise) {
          round.Exercise.map((exercise) => {
            if (exercise.is_done) {
              completed += (round.sets_done || 0) + 1 // sets_done inicializado a 0 si es undefined
            }
          })
        }
      })
    })

    console.log('[3] [completedExercises]', completed)
    return completed
  }, [training_stages])

  const getItemActivated = (
    training_stages: TrainingStages,
    trainingIds: [number, number, number]
  ): ItemActivated => {
    const [exerciseIndex, roundIndex, stageIndex] = trainingIds
    let itemData: ItemActivated = {
      round: undefined,
      exercise: undefined,
      altExercise: [],
      category: '',
    }
    if (training_stages) {
      const stage = training_stages[stageIndex]
      const round = stage?.rounds[roundIndex]
      const exercise = round?.Exercise?.[exerciseIndex]
      if (stage && round && exercise) {
        itemData = {
          round: round,
          exercise: exercise,
          altExercise: exercise?.Alternative.map((Alternative) => ({
            ...Alternative,
            is_selected: false,
          })),
          category: stage.category,
        }
      }
    }
    return itemData
  }

  const getNextItem = (training_stages: TrainingStages, trainingIds: [number, number, number]) => {
    let [exerciseIndex, roundIndex, stageIndex] = trainingIds

    const currentStage = training_stages![stageIndex]
    const currentRound = currentStage?.rounds[roundIndex]
    const nextExerciseIndex = exerciseIndex + 1

    if (currentRound && nextExerciseIndex < (currentRound.Exercise?.length || 0)) {
      return getItemActivated(training_stages, [nextExerciseIndex, roundIndex, stageIndex])
    } else if (
      currentRound &&
      currentRound.sets_done !== undefined &&
      currentRound.sets_done + 1 < currentRound.sets!
    ) {
      return getItemActivated(training_stages, [0, roundIndex, stageIndex])
    } else if (currentRound && roundIndex + 1 < currentStage.rounds.length) {
      return getItemActivated(training_stages, [0, roundIndex + 1, stageIndex])
    } else if (stageIndex + 1 < training_stages?.length!) {
      return getItemActivated(training_stages, [0, 0, stageIndex + 1])
    }

    // No more exercises (end of training)
    return null
  }

  const itemActivated = useMemo(() => {
    if (!training_stages) return null
    const result = getItemActivated(training_stages!, trainingIds)
    // console.log('CURRENT IDS', trainingIds, result)

    console.log('[4] [getItemActivated]', result)
    return result
  }, [training_stages, trainingIds])

  const nextItem = useMemo(() => {
    if (!training_stages) return null
    const result = getNextItem(training_stages!, trainingIds)
    console.log('[5] [nextItem]', result)
    // console.log('NEXT    IDS', trainingIds, result)
    return result
  }, [training_stages, trainingIds])

  const actualStage = useMemo(() => {
    if (!training_stages) return null
    const result = training_stages![trainingIds[2]]

    console.log('[6] [actualStage]', result)

    return result
  }, [training_stages])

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
