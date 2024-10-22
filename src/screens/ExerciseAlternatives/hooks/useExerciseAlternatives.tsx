import { useContext, useState } from 'react'
import { useRouter } from 'expo-router'

import { StagesDataStorePlayer } from '@Evolui/contexts'
import { useTrainingData } from '@Evolui/screens/Fitness/views/TrainingPlayer/hook'

export const useExerciseAlternatives = (
  trainingData: StagesDataStorePlayer,
  setTrainingData: (data: StagesDataStorePlayer) => void
) => {
  const { itemActivated, trainingIds } = useTrainingData(trainingData)
  const [activatedId, setActivatedId] = useState<number | null>(null)
  const [exerciseIndex, roundIndex, stageIndex] = trainingIds
  const { activeTraining } = trainingData

  const title = trainingData.generalData?.Name

  const handleIsOpenId = (altId: number) => {
    setActivatedId(altId)
    // console.log('[handleIsOpenId]', altId)
  }

  const handleSelected = () => {
    const trainingStages = activeTraining?.training_stages!

    const stages = [
      trainingStages.warm_up && {
        id: 1,
        rounds: [...trainingStages.warm_up],
        category: 'warm_ups',
      },
      {
        id: 2,
        rounds: [...trainingStages.main_training],
        category: 'trainings',
      },
      trainingStages.stretche && {
        id: 3,
        rounds: [...trainingStages.stretche],
        category: 'stretchings',
      },
    ].filter(Boolean)

    const exercises = stages.map((stage, sIdx) => {
      if (sIdx !== stageIndex) return stage

      const updatedRounds = stage?.rounds.map((round, rIdx) => {
        if (rIdx !== roundIndex) return round

        const updatedExercises = round.Exercise?.map((exercise, eIdx) => {
          if (eIdx !== exerciseIndex) return exercise
          const updatedAlternative = exercise.Alternative.map((alternative) => {
            if (alternative.id !== activatedId) {
              return { ...alternative, is_selected: false }
            }
            return { ...alternative, is_selected: true }
          })
          return { ...exercise, alternative: updatedAlternative }
        })

        return { ...round, exercises: updatedExercises }
      })

      return { ...stage, rounds: updatedRounds }
    })

    // console.log(
    //   '\n[Exercises] ',
    //   exercises[stageIndex].rounds[roundIndex].exercises![exerciseIndex].alternative.find(
    //     (i) => i.is_selected
    //   )?.title
    // )
    setTrainingData({
      ...trainingData,
      activeTraining: {
        ...activeTraining,
        training_stages: {
          ...exercises,
          main_training: exercises[1]?.rounds || trainingStages.main_training,
          warm_up: exercises[0]?.rounds || trainingStages.warm_up,
          stretche: exercises[2]?.rounds || trainingStages.stretche,
        },
      },
    })
  }

  return {
    title,
    trainingData,
    itemActivated,
    activatedId,
    handleIsOpenId,
    handleSelected,
  }
}
