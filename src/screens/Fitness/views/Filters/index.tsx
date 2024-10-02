import { useLocalSearchParams } from 'expo-router'
import { ProgramsFilters } from '../../components/filters/programFilters'
import { TrainingIsolatedsFilters } from '../../components/filters/trainingIsolatedsFilters'

export const FiltersView = () => {
  const { view } = useLocalSearchParams()
  if (view === 'programs') {
    return <ProgramsFilters />
  }
  return <TrainingIsolatedsFilters />
}
