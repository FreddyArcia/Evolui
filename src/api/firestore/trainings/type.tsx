import { TrainingData } from "@Evolui/api/training/type";


export interface CreateFitnessTraining {
    user_id: string,
}

export type UpdateTrainingData = Partial<TrainingData>;