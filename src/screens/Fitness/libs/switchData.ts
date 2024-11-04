import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { FilterData } from '../hooks/useFilteringResult'
import { filterProgramAndTrainingIso } from './filterProg_TrainingIso'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { isFavoriteProgram, isFavoriteTrainingIso } from './isFavorite'
import { WishedProgramData, WishedTrainingData } from '@Evolui/api/firestore/wished/type'

interface SwitchDataProp {
  filterData: Partial<FilterData>
  programs?: ProgramPopulate[]
  trainingIsolateds?: TrainingIsolatedPopulate[]
  programWished?: WishedProgramData[]
  trainingWished?: WishedTrainingData[]
}

export const switchData = ({
  filterData,
  programs,
  trainingIsolateds,
  programWished,
  trainingWished,
}: SwitchDataProp) => {
  const { view, listBy } = filterData
  if (programs && view === 'programs') {
    if (listBy === 'wished' && programWished)
      return filterProgramAndTrainingIso(
        programs.filter((item) =>
          isFavoriteProgram(item.attributes.uuid, programWished)
        ) as ProgramPopulate[],
        filterData
      )
    return filterProgramAndTrainingIso(programs as ProgramPopulate[], filterData)
  } else if (trainingIsolateds && view === 'training-isolateds') {
    if (listBy === 'wished' && trainingWished)
      return filterProgramAndTrainingIso(
        trainingIsolateds.filter((item) =>
          isFavoriteTrainingIso(item.attributes.uuid, trainingWished)
        ) as TrainingIsolatedPopulate[],
        filterData
      )
    return filterProgramAndTrainingIso(trainingIsolateds as TrainingIsolatedPopulate[], filterData)
  } else {
    return []
  }
}
