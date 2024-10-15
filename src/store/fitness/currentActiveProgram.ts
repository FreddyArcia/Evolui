import { ProgramHistory } from "@Evolui/api/firestore/fitness/type";
import { ProgramPopulate } from "@Evolui/api/strapi/programs/type";
import { atom } from "jotai";

export interface CurrentActiveProgram {
    activeProgram: ProgramPopulate
    numberOfWeeks: number
    level: number
    history: ProgramHistory
  }

export const currentActiveProgramAtom = atom<CurrentActiveProgram | null>(null);