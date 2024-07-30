import { TasksData } from "@Evolui/api/firestore/tasks/type";
import { atom } from "jotai";


export const appTasksAtom = atom<TasksData[] | null>(null);