import { TrainingLocalData } from '@Evolui/api/training/type';
import { atom } from 'jotai';

interface User {
  uid?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  locale?: string;
  termsAccepted?: boolean;
  privacyPolicyAccepted?: boolean;
  is_signed_in?: boolean;
}

type Team = 'dark' | 'light';

interface Settings {
  team?: Team;
}

export interface AppStore {
  user?: User | null;
  settings?: Settings;
  localTraining?: TrainingLocalData[]
}

const defaultData: AppStore | null = null;

export const appStoreAtom = atom<AppStore | null>(defaultData);