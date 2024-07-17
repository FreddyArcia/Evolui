import { useContext, useState } from 'react'
import { TrainingContext } from '@Evolui/contexts/TrainingContextProps'
import { useTrainingData } from '@Evolui/screens/TrainingPlayer/hook'
import { HistoryModule, RegisterModule } from '../components'

export const useExerciseHistory = () => {
  const { trainingData, setTrainingData } = useContext(TrainingContext)
  const { itemActivated, trainingIds } = useTrainingData(trainingData)
  const [activatedId, setActivatedId] = useState<number | null>(null)
  const [exerciseIndex, roundIndex, stageIndex] = trainingIds
  const { activeTraining } = trainingData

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
  }

  const tabViewData = [
    {
      title: 'Registo',
      content: <RegisterModule />,
    },
    {
      title: 'Histórico',
      content: <HistoryModule />,
    },
  ]
  
  const alternativeActive = itemActivated.exercise?.alternative.find((i) => i.is_selected)
  const setsData = Array.from({ length: itemActivated.round?.sets ?? 1 }, (_, index) => ({
    id: String(index + 1),
    size: 0,
    repit: alternativeActive?.repeats_by_sets ?? 0,
  }))

  return {
    tabViewData,
    setsData,
    trainingData,
    itemActivated,
    activatedId,
    handleIsOpenId,
    handleSelected,
  }
}
