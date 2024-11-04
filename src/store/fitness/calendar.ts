import { StoredDataCalendarFitness } from '@Evolui/api/strapi/programs/type';
import { atom } from 'jotai';

export const calendarFitnessDataAtom = atom<StoredDataCalendarFitness | null>(null);