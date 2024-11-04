import { FilteringResult } from '@Evolui/screens/Fitness/views/Filters/filteringResult'
import { useLocalSearchParams } from 'expo-router'

const FilteringResultDetail = () => {
  const props = useLocalSearchParams()

  return <FilteringResult  filterData={{...props}}/>
}

export default FilteringResultDetail
