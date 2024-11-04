import { TrainingView } from '@Evolui/screens/Fitness/views/Training'
import { useLocalSearchParams } from 'expo-router'

const RederTrainingView = () => {
  const { training_uuid, program_uuid } = useLocalSearchParams()

  return (
    <TrainingView training_uuid={training_uuid as string} program_uuid={program_uuid as string} />
  )
}

export default RederTrainingView
