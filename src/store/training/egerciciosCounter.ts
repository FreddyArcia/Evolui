import { atom } from 'jotai'

export type ExCounterType = {
  toDo: number
  finished: number
  isPlay: boolean
}

export const appExCounterAtom = atom<ExCounterType>({ toDo: 0, finished: 0, isPlay: false })
