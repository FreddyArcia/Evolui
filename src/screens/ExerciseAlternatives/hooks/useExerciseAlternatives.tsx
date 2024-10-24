import { useState } from 'react'
import { StagesDataStorePlayer } from '@Evolui/contexts'
import { useTrainingPlayerData } from '@Evolui/screens/Fitness/views/TrainingPlayer/hook'
import {
  stagesTraductorToPlayer,
  stagesTraductorToStore,
} from '@Evolui/lib/stagesTraductorToPlayer'

export const useExerciseAlternatives = (
  trainingData: StagesDataStorePlayer,
  setTrainingData: (data: StagesDataStorePlayer) => void
) => {
  const { itemActivated, trainingIds } = useTrainingPlayerData(trainingData)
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
    const { validStages } = stagesTraductorToPlayer(trainingData)

    const exercises = validStages.map((stage, sIdx) => {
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

    const { objStages } = stagesTraductorToStore(exercises)
    setTrainingData({
      ...trainingData,
      activeTraining: {
        ...activeTraining,
        training_stages: {
          ...exercises,
          ...objStages,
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
