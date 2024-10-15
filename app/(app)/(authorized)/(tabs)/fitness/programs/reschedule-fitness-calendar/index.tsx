import { FitnessRescheduleCalendar } from "@Evolui/screens/Fitness/views/Programs/rescheduleCalendar"
import { useLocalSearchParams } from "expo-router"
  
const RenderFitnessRescheduleCalendar = () => {
    const { program_uuid } = useLocalSearchParams()
  
    return <FitnessRescheduleCalendar program_uuid={program_uuid as string} />
  }

export default RenderFitnessRescheduleCalendar