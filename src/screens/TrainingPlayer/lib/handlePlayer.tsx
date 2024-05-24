import { TrainingStorePlayer } from "@Evolui/contexts/TrainingContextProps"
import { ActionsPlayer, ItemActivated } from "../type";

export const handlePlayer = (
    item: ItemActivated,
    action: ActionsPlayer,
    trainingData: TrainingStorePlayer,
    setTrainingData: (data: TrainingStorePlayer) => void
  ) => {
    const training_stages = trainingData.activeTraining?.training_stages;

    if (training_stages) {
      let categoryArray = training_stages[item.category!]
      if (categoryArray && categoryArray.length > 0) {
        const currentIndex = categoryArray.findIndex((stage) => stage.id === item.data?.id)
        const updatedArray = categoryArray.map((stage, index) => {
          if (index === currentIndex) {
            switch (action) {
              case 'play':
                return { ...stage, is_active: true, is_done: false }
              case 'forward':
                return { ...stage, is_active: false, is_done: true }
              default:
                return { ...stage, is_active: false, is_done: false }
            }
          } else if (action === 'back' && index === currentIndex - 1) {
            return { ...stage, is_active: true, is_done: false }
          } else if (action === 'forward' && index === currentIndex + 1) {
            return { ...stage, is_active: true, is_done: false }
          } else {
            return { ...stage, is_active: false }
          }
        })

        setTrainingData({
          ...trainingData,
          activeTraining: {
            ...trainingData.activeTraining,
            training_stages: {
              ...trainingData.activeTraining?.training_stages,
              [item.category!]: updatedArray,
            },
          },
        })
      }
    }
  }