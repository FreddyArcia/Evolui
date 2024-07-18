import { useMemo } from 'react'
import { TrainingStorePlayer } from '@Evolui/contexts/TrainingContextProps'
import { ItemActivated } from '../type'
import { TrainingStages } from '@Evolui/api/training/type'
import { useAtom } from 'jotai'
import { trainingStateAtom } from '@Evolui/store/training/trainingState'

export const categoryList: Array<string> = ['warm_ups', 'trainings', 'stretchings']

export const useTrainingData = (trainingData: TrainingStorePlayer) => {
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
        if (round.exercises && round.sets_done !== undefined) {
          round.exercises.forEach(exercise => {
            if (exercise.is_done) {
              completed += (round.sets_done || 0) +1;
            }
          });
        }
      });
    });
  
    return completed;
  }, [training_stages]);
  


  const getItemActivated = (
    training_stages: TrainingStages[] | undefined,
    trainingIds: [number, number, number]
  ): ItemActivated => {
    const [exerciseIndex, roundIndex, stageIndex] = trainingIds;
    let itemData: ItemActivated = { round: undefined, exercise: undefined, category: '' };
  
    if (training_stages) {
      const stage = training_stages[stageIndex];
      const round = stage?.rounds[roundIndex];
      const exercise = round?.exercises?.[exerciseIndex];

      if (stage && round && exercise) {
        itemData = {
          round: round,
          exercise: exercise,
          category: stage.category,
        };
      }
    }
    // console.log("[itemdata] -> ", itemData);
    return itemData;
  };
  
  const [trainingIds] = useAtom(trainingStateAtom);

  const itemActivated = useMemo(
    () => getItemActivated(training_stages, trainingIds),
    [training_stages, trainingIds]
  );

  const actualStage = training_stages[trainingIds[2]]

  return {
    training_stages,
    warm_ups,
    trainings,
    stretchings,
    itemActivated,
    totalExercises,
    completedExercises,
    trainingIds,
    actualStage
  }
}

