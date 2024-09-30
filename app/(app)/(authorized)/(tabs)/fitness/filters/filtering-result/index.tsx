import { FilteringResult } from '@Evolui/screens/Fitness/views/Filters/filteringResult'
import { useLocalSearchParams } from 'expo-router'

const FilteringResultDetail = () => {
  const { objetive, style, trainer, place } = useLocalSearchParams()

  const filterData = {
    objetive: objetive as string,
    style: style as string,
    trainer: trainer as string,
    place: place as string,
  }

  return <FilteringResult filterData={filterData} />
}

export default FilteringResultDetail
