import { TrainingDayData } from "@Evolui/api/strapi/programs/type";
import { atom } from "jotai";

export const isolatedTrainingAtom = atom<TrainingDayData | null>(null);
