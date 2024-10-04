import { TrainerDetailsView } from '@Evolui/screens/Fitness/views/Trainers/trainerDetails'
import { useLocalSearchParams } from 'expo-router'

const TrainerDetail = () => {
  const { trainer_uuid } = useLocalSearchParams()

  return <TrainerDetailsView trainer_uuid={trainer_uuid as string} />
}

export default TrainerDetail
