import { HandleGetActiveProgramResponse } from "@Evolui/api/strapi/programs/type";
import { atom } from "jotai";

export const currentActiveProgramAtom = atom<HandleGetActiveProgramResponse | null>(null);