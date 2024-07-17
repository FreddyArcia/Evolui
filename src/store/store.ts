import { Person } from '@Evolui/api/firestore/persons/type';
import { TrainingData } from '@Evolui/api/training/type';
import { atom } from 'jotai';

interface User {
  is_signed_in: boolean;
  user_uuid: string;
  email?: string;
  person: Person;
}

type Team = 'dark' | 'light';

interface Settings {
  team?: Team;
}

export interface AppStore {
  user: User | null;
  settings?: Settings;
  local_training?: TrainingData[]
}

const defaultData: AppStore | null = null;

export const appStoreAtom = atom<AppStore | null>(defaultData);