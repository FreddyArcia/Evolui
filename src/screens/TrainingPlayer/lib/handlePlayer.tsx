import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { ActionsPlayer, ItemActivated } from '../type'

export const handlePlayer = (
  item: ItemActivated,
  action: ActionsPlayer,
  trainingData: TrainingStorePlayer,
  setTrainingData: (data: TrainingStorePlayer) => void
): Promise<{ initiateRest: boolean }> => {
  return new Promise((resolve) => {
    const trainingStages = trainingData.activeTraining?.training_stages
    if (!trainingStages) return

    const currentStageIndex = trainingStages.findIndex((stage) => stage.id === item.round?.id)
    if (currentStageIndex === -1 || !item.round) return

    const currentStage = trainingStages[currentStageIndex]
    const rounds = currentStage.rounds
    const currentRoundIndex = rounds.findIndex((round) => round.id === item.round?.id)
    if (currentRoundIndex === -1) return

    const currentRound = rounds[currentRoundIndex]
    const exercises = currentRound.exercises
    if (!exercises) return

    const currentExerciseIndex = exercises.findIndex((ex) => ex.id === item.exercise?.id)
    if (currentExerciseIndex === -1) return

    const currentExercise = exercises[currentExerciseIndex]
    if (!currentExercise) return

    let initiateRest = false

    switch (action) {
      case 'play':
        if (item.exercise) {
          item.exercise.is_active = true
          item.exercise.is_done = false
        }
        break
      case 'pause':
        currentExercise.is_active = false
        break
      case 'forward':
        currentExercise.is_active = false
        currentExercise.is_done = true

        // console.log(
        //   '[Verificar] si es el último ejercicio del round actual:',
        //   currentExerciseIndex === exercises.length - 1
        // )
        if (currentExerciseIndex === exercises.length - 1) {
          exercises.forEach((ex) => {
            ex.is_active = false
            ex.is_done = true
          })

          // console.log(
          //   '[Verificar] si todos los sets del round actual han sido completados:',
          //   currentRound.sets_done! + 1 >= currentRound.sets
          // )

          if (currentRound.sets_done! + 1 >= currentRound.sets) {
            initiateRest = true
            // console.log(
            //   '[Verificar] si es el último round en la categoría actual:',
            //   currentRoundIndex === rounds.length - 1
            // )

            if (currentRoundIndex === rounds.length - 1) {
              // console.log(
              //   '[Verificar] si es la última categoría:',
              //   currentStageIndex === trainingStages.length - 1
              // )

              if (currentStageIndex === trainingStages.length - 1) {
                console.log('5. Finalización')
              } else {
                // console.log('4. Avanzar a la primera ronda de la siguiente categoría')
                const nextStage = trainingStages[currentStageIndex + 1]
                const nextRound = nextStage.rounds[0]
                if (nextRound && nextRound.exercises && nextRound.exercises.length > 0) {
                  nextRound.exercises[0].is_active = true
                  nextRound.exercises[0].is_done = false
                }
              }
            } else {
              const nextRound = rounds[currentRoundIndex + 1]
              // console.log(
              //   '3. Avanzar a la siguiente ronda',
              //   nextRound && nextRound.exercises && nextRound.exercises.length > 0
              // )
              if (nextRound && nextRound.exercises && nextRound.exercises.length > 0) {
                nextRound.exercises[0].is_active = true
                nextRound.exercises[0].is_done = false
              }
            }
          } else {
            // console.log(
            //   '2. Último ejercicio del round incrementar sets_done y reiniciar todos los ejercicios'
            // )

            currentRound.sets_done = (currentRound.sets_done || 0) + 1
            exercises.forEach((ex) => {
              ex.is_active = false
              ex.is_done = false
            })
            exercises[0].is_active = true
          }
        } else {
          // console.log('1. No es el último ejercicio del round, avanzar al siguiente ejercicio')
          exercises[currentExerciseIndex + 1].is_active = true
          exercises[currentExerciseIndex + 1].is_done = false
        }
        break

      case 'back':
        currentExercise.is_active = false
        if (currentExerciseIndex > 0) {
          exercises[currentExerciseIndex - 1].is_active = true
          exercises[currentExerciseIndex - 1].is_done = false
        } else {
          if (currentRoundIndex > 0) {
            const previousRound = rounds[currentRoundIndex - 1]
            previousRound.exercises![previousRound.exercises!.length - 1].is_active = true
            previousRound.exercises![previousRound.exercises!.length - 1].is_done = false
          } else {
            if (currentStageIndex > 0) {
              const previousStage = trainingStages[currentStageIndex - 1]
              const previousRound = previousStage.rounds[previousStage.rounds.length - 1]
              previousRound.exercises![previousRound.exercises!.length - 1].is_active = true
              previousRound.exercises![previousRound.exercises!.length - 1].is_done = false
            } else {
              exercises.forEach((ex) => {
                ex.is_active = false
                ex.is_done = false
              })
              exercises[0].is_active = true
            }
          }
        }
        break
    }
    const restNeeded = currentRound.sets_done! >= currentRound.sets
    setTrainingData({
      ...trainingData,
      activeTraining: {
        ...trainingData.activeTraining,
        training_stages: trainingStages.map((stage) => {
          if (stage.id === currentStage.id) {
            return {
              ...stage,
              rounds: stage.rounds.map((round) => {
                if (round.id === item.round?.id) {
                  return {
                    ...round,
                    exercises: exercises,
                  }
                }
                return round
              }),
            }
          }
          return stage
        }),
      },
    })
    resolve({ initiateRest })
  })
}
