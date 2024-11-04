import { TrainingDayData } from '@Evolui/api/strapi/programs/type';
import { atom } from 'jotai';

export const calendarIsolatedTrainingDataAtom = atom<TrainingDayData[] | null>(null);

