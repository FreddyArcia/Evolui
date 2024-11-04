import { RercordDetailsView } from '@Evolui/screens/Fitness/views/Records/recordDetails'
import { useLocalSearchParams } from 'expo-router'

const RercordDetails = () => {
  const { exercise_uuid } = useLocalSearchParams()

  return <RercordDetailsView exercise_uuid={exercise_uuid as string} />
}

export default RercordDetails
