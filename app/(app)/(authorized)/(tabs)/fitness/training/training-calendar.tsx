import { TrainingCalendar } from "@Evolui/screens/TrainingCalendar";
import { useLocalSearchParams } from "expo-router";

const TraininCalendarRender = () => {
    const { training_uuid } = useLocalSearchParams()

 return <TrainingCalendar training_uuid={training_uuid as string}/>
}
export default TraininCalendarRender