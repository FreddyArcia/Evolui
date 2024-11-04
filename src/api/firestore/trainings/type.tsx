import { TrainingData } from "@Evolui/api/training/type";


export interface FitnessTraining {
    user_uuid: string,
}

export type UpdateTrainingData = Partial<TrainingData>;