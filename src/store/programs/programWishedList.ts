import { TasksData } from "@Evolui/api/firestore/tasks/type";
import { WishedProgramData } from "@Evolui/api/firestore/wished/type";
import { atom } from "jotai";


export const appProgramWishedAtom = atom<WishedProgramData[] | null>(null);