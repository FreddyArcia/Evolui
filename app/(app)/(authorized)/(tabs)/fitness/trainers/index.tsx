import { TrainersListView } from "@Evolui/screens/Fitness/views/Trainers";
import { useLocalSearchParams } from "expo-router";

const TarinerDetail = () => {
    const { program_uuid } = useLocalSearchParams()
  
    return <TrainersListView trainer_uuid={program_uuid as string} />
  }

export default TarinerDetail