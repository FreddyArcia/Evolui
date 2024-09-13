import { ScheduleEntry } from '@Evolui/api/training/type';
import { atom } from 'jotai';

export const calendarDataAtom = atom<ScheduleEntry[] | null>(null);

