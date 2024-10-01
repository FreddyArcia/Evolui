import { ScheduleEntry } from '@Evolui/api/training/type';
import { atom } from 'jotai';

export const calendarWeeklyDataAtom = atom<ScheduleEntry[] | null>(null);

