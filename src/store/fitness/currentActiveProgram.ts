import { ProgramTrainingData } from "@Evolui/api/firestore/fitness/type";
import { ProgramPopulate } from "@Evolui/api/strapi/programs/type";
import { atom } from "jotai";

export interface CurrentActiveProgram {
    activeProgram: ProgramPopulate
    numberOfWeeks: number
    level: number
    activeTraining: ProgramTrainingData[]
  }

export const currentActiveProgramAtom = atom<CurrentActiveProgram | null>(null);