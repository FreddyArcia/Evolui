import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type';
import { atom } from 'jotai';

export const trainingIsStraiData = atom<TrainingIsolatedPopulate | null>(null);