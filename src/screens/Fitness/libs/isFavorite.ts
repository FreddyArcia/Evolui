import { WishedProgramData, WishedTrainingData } from '@Evolui/api/firestore/wished/type'

export const isFavoriteProgram = (uuid: string, programWished: WishedProgramData[]): boolean => {
  return programWished?.some((wished) => wished.program_uuid === uuid) ?? false
}
export const isFavoriteTrainingIso = (
  uuid: string,
  programWished: WishedTrainingData[]
): boolean => {
  return programWished?.some((wished) => wished.training_uuid === uuid) ?? false
}
