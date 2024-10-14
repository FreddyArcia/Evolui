import { WeekTrainingData } from "@Evolui/api/firestore/fitness/type";
import { atom } from "jotai";



export const rescheduleActiveProgram = atom<WeekTrainingData[] | null>(null);