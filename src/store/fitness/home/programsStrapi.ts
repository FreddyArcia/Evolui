import { ProgramPopulate } from '@Evolui/api/strapi/programs/type';
import { atom } from 'jotai';

export const programsStraiData = atom<ProgramPopulate | null>(null);