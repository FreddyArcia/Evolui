import { useMemo } from 'react'
import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { ItemActivated } from '../type'

export const categoryList: Array<string> = ['warm_ups', 'trainings', 'stretchings']

const useTrainingData = (trainingData: TrainingStorePlayer) => {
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

  const warm_ups = useMemo(() => {
    return trainingData.activeTraining?.training_stages?.filter(
      (item) => item.category === 'warm_ups'
    )
  }, [trainingData.activeTraining?.training_stages])

  const trainings = useMemo(() => {
    return trainingData.activeTraining?.training_stages?.filter(
      (item) => item.category === 'trainings'
    )
  }, [trainingData.activeTraining?.training_stages])

  const stretchings = useMemo(() => {
    return trainingData.activeTraining?.training_stages?.filter(
      (item) => item.category === 'stretchings'
    )
  }, [trainingData.activeTraining?.training_stages])

  const totalExercises = useMemo(() => {
    let total = 0;
    training_stages.forEach(stage => {
      stage.rounds.forEach(round => {
        const exercisesPerRound = round.exercises ? round.exercises.length : 0;
        const totalExercisesInRound = exercisesPerRound * round.sets;
        total += totalExercisesInRound;
      });
    });

    return total;
  }, [training_stages]);

  const completedExercises = useMemo(() => {
    let completed = 0;

    training_stages.forEach(stage => {
      stage.rounds.forEach(round => {
        const totalExercisesPerRound = round.exercises ? round.exercises.length : 0;

        // Contar ejercicios completados por los sets que ya fueron completados
        completed += round.sets_done! * totalExercisesPerRound;

        // Contar ejercicios completados en el set actual
        if (round.exercises) {
          let currentSetCompleted = 0;
          round.exercises.forEach(exercise => {
            if (exercise.is_done) {
              currentSetCompleted++;
            }
          });

          // Si el round no ha terminado aún, sumar los ejercicios completados del set actual
          if (round.sets_done! < round.sets) {
            completed += currentSetCompleted;
          }
        }
      });
    });

    return completed;
  }, [training_stages]);

  const itemActivated = useMemo(() => {
    let itemData: ItemActivated | null = { round: undefined, exercise: undefined, category: '' }

    let fineData = false
    if (training_stages?.length! > 0) {
      training_stages?.map((item) => {
        if (!fineData) {
          const round = item.rounds.find((round) => round.sets !== round.sets_done)
          const alternative = round?.exercises!.find((exer) => {
            if (!exer.is_done) {
              return exer.alternative
            }
          })

          if (alternative) {
            // console.log('\n[category actual]', item.category, '\n[alternative actual]', alternative)
            itemData = {
              round: round,
              exercise: alternative,
              category: item.category,
            }
            fineData = true
          }
        }
      })
    }

    return itemData
  }, [training_stages])

  return {
    training_stages,
    warm_ups,
    trainings,
    stretchings,
    itemActivated,
    totalExercises,
    completedExercises,
  }
}

export default useTrainingData
