import { atom } from 'jotai'

export type ExCounterType = {
  toDo: number
  finished: number
  restTime: number
  trainingIsPlay: boolean
  isResting: boolean
}
export type TotalRestTimeType = number
export const exCounterDefaultData = {
  toDo: 0,
  finished: 1,
  restTime: 0,
  isResting: false,
  trainingIsPlay: false,
}
export const totalRestTimeDefaultData = 0

export const appExCounterAtom = atom<ExCounterType>(exCounterDefaultData)
export const appTotalRestTime = atom<TotalRestTimeType>(totalRestTimeDefaultData)
