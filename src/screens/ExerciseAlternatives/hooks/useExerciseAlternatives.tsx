import { useContext, useState } from 'react'
import { useRouter } from 'expo-router'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { addAlphaToColor } from '@Evolui/design-system'
import { useTrainingData } from '@Evolui/screens/TrainingPlayer/hook'

export const useExerciseAlternatives = () => {
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const { itemActivated, trainingIds } = useTrainingData(trainingData)
  const [activatedId, setActivatedId] = useState<number | null>(null)
  const [exerciseIndex, roundIndex, stageIndex] = trainingIds
  const { activeTraining } = trainingData
  const { back } = useRouter()

  const handleIsOpenId = (altId: number) => {
    setActivatedId(altId)
    console.log('\n[handleIsOpenId]', altId)
  }

  const handleSelected = () => {
    const trainingStages = activeTraining?.training_stages!

    const exercises = trainingStages.map((stage, sIdx) => {
      if (sIdx !== stageIndex) return stage

      const updatedRounds = stage.rounds.map((round, rIdx) => {
        if (rIdx !== roundIndex) return round

        const updatedExercises = round.exercises?.map((exercise, eIdx) => {
          if (eIdx !== exerciseIndex) return exercise
          const updatedAlternative = exercise.alternative.map((alternative) => {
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

    console.log(
      '\n[Exercises] ',
      exercises[stageIndex].rounds[roundIndex].exercises![exerciseIndex].alternative.find(
        (i) => i.is_selected
      )?.title
    )
    setTrainingData({
      ...trainingData,
      activeTraining: {
        ...activeTraining,
        training_stages: exercises,
      },
    })
    back()
  }

  return {
    trainingData,
    itemActivated,
    activatedId,
    handleIsOpenId,
    handleSelected,
  }
}
