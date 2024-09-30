import { ProgramDetailsView } from '@Evolui/screens/Fitness/views/Programs'
import { useLocalSearchParams } from 'expo-router'

const ProgramDetail = () => {
  const { program_uuid } = useLocalSearchParams()

  return <ProgramDetailsView program_uuid={program_uuid as string} />
}

export default ProgramDetail
