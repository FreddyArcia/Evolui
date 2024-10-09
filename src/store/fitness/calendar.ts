import { FilteredTrainingDayData } from '@Evolui/api/strapi/programs/type';
import { atom } from 'jotai';

export const calendarFitnessDataAtom = atom<FilteredTrainingDayData[] | null>(null);