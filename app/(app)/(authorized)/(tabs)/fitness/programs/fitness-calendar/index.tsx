import { FitnessCalendar } from "@Evolui/screens/Fitness/views/Programs/fitnessCalendar";
import { useLocalSearchParams } from "expo-router";

const RenderFitnessCalendar = () => {
    const { program_uuid } = useLocalSearchParams()
  
    return <FitnessCalendar program_uuid={program_uuid as string} />
  }
  
export default RenderFitnessCalendar