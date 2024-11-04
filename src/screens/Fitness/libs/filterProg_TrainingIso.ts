import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { FilterData } from '../hooks/useFilteringResult'

export const filterProgramAndTrainingIso = (
  data: ProgramPopulate[] | TrainingIsolatedPopulate[],
  filterData: Partial<FilterData>
): ProgramPopulate[] | TrainingIsolatedPopulate[] => {
  const { view, Objective, Style, trainer, Location, Level } = filterData
  if (view === 'programs') {
    return (data as ProgramPopulate[]).filter((item) => {
      const matchesObjective =
        Objective && Objective !== 'all'
          ? item.attributes.Objective.toLowerCase() === Objective.toLowerCase()
          : true
      const matchesStyle =
        Style && Style !== 'all'
          ? item.attributes.Style.toLowerCase() === Style.toLowerCase()
          : true
      const matchesTrainer =
        trainer && trainer !== 'all' ? String(item.attributes.createdBy.id) === trainer : true
      const matchesPlace =
      Location && Location !== 'all'
          ? item.attributes.Location.toLowerCase() === Location.toLowerCase()
          : true

      return matchesObjective && matchesStyle && matchesTrainer && matchesPlace
    })
  } else {
    return (data as TrainingIsolatedPopulate[]).filter((item) => {
      const matchesObjective =
        Objective && Objective !== 'all'
          ? item.attributes.Objective.toLowerCase() === Objective.toLowerCase()
          : true
      const matchesStyle =
        Style && Style !== 'all'
          ? item.attributes.Style.toLowerCase() === Style.toLowerCase()
          : true
      const matchesTrainer =
        trainer && trainer !== 'all' ? String(item.attributes.createdBy.id) === trainer : true
      const matchesPlace =
      Location && Location !== 'all'
          ? item.attributes.Location.toLowerCase() === Location.toLowerCase()
          : true
      const matchesLevel =
        Level && Level !== 'all'
          ? item.attributes.Level.toLowerCase() === Level.toLowerCase()
          : true

      return matchesObjective && matchesStyle && matchesTrainer && matchesPlace && matchesLevel
    })
  }
}
