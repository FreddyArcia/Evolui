import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { FilterData } from '../hooks/useFilteringResult'

export const filterProgramAndTrainingIso = (
  data: ProgramPopulate[] | TrainingIsolatedPopulate[],
  filterData: Partial<FilterData>
): ProgramPopulate[] | TrainingIsolatedPopulate[] => {
  const { view, objective, style, trainer, place, level } = filterData
  if (view === 'programs') {
    return (data as ProgramPopulate[]).filter((item) => {
      const matchesObjective =
        objective && objective !== 'all'
          ? item.attributes.Objective.toLowerCase() === objective.toLowerCase()
          : true
      const matchesStyle =
        style && style !== 'all'
          ? item.attributes.Style.toLowerCase() === style.toLowerCase()
          : true
      const matchesTrainer =
        trainer && trainer !== 'all' ? String(item.attributes.createdBy.id) === trainer : true
      const matchesPlace =
        place && place !== 'all'
          ? item.attributes.Location.toLowerCase() === place.toLowerCase()
          : true

      return matchesObjective && matchesStyle && matchesTrainer && matchesPlace
    })
  } else {
    return (data as TrainingIsolatedPopulate[]).filter((item) => {
      const matchesObjective =
        objective && objective !== 'all'
          ? item.attributes.Objective.toLowerCase() === objective.toLowerCase()
          : true
      const matchesStyle =
        style && style !== 'all'
          ? item.attributes.Style.toLowerCase() === style.toLowerCase()
          : true
      const matchesTrainer =
        trainer && trainer !== 'all' ? String(item.attributes.createdBy.id) === trainer : true
      const matchesPlace =
        place && place !== 'all'
          ? item.attributes.Location.toLowerCase() === place.toLowerCase()
          : true
      const matchesLevel =
        level && level !== 'all'
          ? item.attributes.Level.toLowerCase() === level.toLowerCase()
          : true

      return matchesObjective && matchesStyle && matchesTrainer && matchesPlace && matchesLevel
    })
  }
}
