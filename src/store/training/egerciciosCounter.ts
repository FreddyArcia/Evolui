import { atom } from 'jotai'

export type EgerciciosCounterType = {
  toDo: number
  finished: number
  isPlay: boolean
}

export const appEgerciciosCounterAtom = atom<EgerciciosCounterType>({ toDo: 0, finished: 0, isPlay: false })
