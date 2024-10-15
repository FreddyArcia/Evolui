import { FilterData } from '../hooks/useFilteringResult'

export const filtersAddedFc = (filterData: Partial<FilterData>) => {
  const { Objective, Style, trainer, Location, Level } = filterData
  const filtersAdded =
    (!!Objective && Objective !== 'all') ||
    (!!Style && Style !== 'all') ||
    (!!trainer && trainer !== 'all') ||
    (!!Location && Location !== 'all') ||
    (!!Level && Level !== 'all')
  return filtersAdded
}
