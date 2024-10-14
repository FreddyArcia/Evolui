import { FilterData } from '../hooks/useFilteringResult'

export const filtersAddedFc = (filterData: Partial<FilterData>) => {
  const { objective, style, trainer, place, level } = filterData
  const filtersAdded =
    (!!objective && objective !== 'all') ||
    (!!style && style !== 'all') ||
    (!!trainer && trainer !== 'all') ||
    (!!place && place !== 'all') ||
    (!!level && level !== 'all')
  return filtersAdded
}
