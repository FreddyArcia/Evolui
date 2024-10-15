import { FitnessParams } from "@Evolui/hooks/useNavigateTo"

export const programsItialFilterData: Partial<FitnessParams> = {
  Location: 'all',
  Style: 'all',
  Objective: 'all',
  trainer: 'all',
}

export const trainingIsolatedsItialFilterData: Partial<FitnessParams> = {
  Location: 'all',
  Style: 'all',
  level: 'all',
  Objective: 'all',
  trainer: 'all',
}

export const placeData = [
  { option: 'Todo', value: 'all' },
  { option: 'Casa', value: 'Casa' },
  { option: 'Ginásio', value: 'Ginásio' },
]

export const styleData = [
  { option: 'Todo', value: 'all' },
  { option: 'Estilo 1', value: 'Estilo 1' },
  { option: 'Estilo 2', value: 'Estilo 2' },
  { option: 'Estilo 3', value: 'Estilo 3' },
  { option: 'Estilo 4', value: 'Estilo 4' },
  { option: 'Estilo 5', value: 'Estilo 5' },
]

export const objertiveData = [
  { option: 'Todo', value: 'all' },
  { option: 'Emagrecer', value: 'Emagrecer' },
  { option: 'Aumentar massa muscular', value: 'Aumentar massa muscular' },
  { option: 'Manter peso', value: 'Manter peso' },
  { option: 'Ser ativa', value: 'Ser ativa' },
]

export const trainerData = [
  { option: 'Todo', value: 'all' },
  { option: 'Nome 1', value: 'trainer_1' },
  { option: 'Nome 2', value: 'trainer_2' },
  { option: 'Nome 3', value: 'trainer_3' },
  { option: 'Nome 4', value: 'trainer_4' },
]

export const levelData = [
  { option: 'Todo', value: 'all' },
  { option: 'Iniciante', value: 'Iniciante' },
  { option: 'Intermédio', value: 'Intermédio' },
  { option: 'Avançado', value: 'Avançado' },
]
