import { SetData, StagesDataToPlayer } from '@Evolui/api/strapi/training-isolateds/type'
import { StagesDataStorePlayer } from '@Evolui/contexts'

export const stagesTraductorToPlayer = (
  prevState: StagesDataStorePlayer
): {
  validStages: Array<{
    id: number
    rounds: Partial<SetData>[]
    category: string
  }>
  new_training_stages?: StagesDataToPlayer | null
} => {
  const training_stages = prevState.activeTraining?.training_stages as StagesDataToPlayer
  const stages = [
    training_stages.warm_up && {
      id: 1,
      rounds: [...training_stages.warm_up],
      category: 'warm_ups',
    },
    {
      id: 2,
      rounds: [...training_stages.main_training],
      category: 'trainings',
    },
    training_stages.stretche && {
      id: 3,
      rounds: [...training_stages.stretche],
      category: 'stretchings',
    },
  ]

  const validStages = stages.filter(Boolean) as {
    id: number
    rounds: Partial<SetData>[]
    category: string
  }[]

  const newTrainingStages = {
    main_training: validStages[1]?.rounds || training_stages.main_training,
    warm_up: validStages[0]?.rounds || training_stages.warm_up,
    stretche: validStages[2]?.rounds || training_stages.stretche,
  }

  return { validStages, new_training_stages: newTrainingStages }
}

export const stagesTraductorToStore = (
  stages: {
    id: number
    rounds: Partial<SetData>[]
    category: string
  }[]
) => {
  const objStages = {
    main_training: stages[1]?.rounds,
    warm_up: stages[0]?.rounds,
    stretche: stages[2]?.rounds,
  }

  return {objStages}
}
