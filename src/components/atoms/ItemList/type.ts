import { Exercise, RoundTraining } from "@Evolui/api/training/type"
import { ActionsPlayerVariants } from "@Evolui/screens/Fitness/views/TrainingPlayer/components"
import { ExCounterType } from "@Evolui/store/training/egerciciosCounter"

export interface ItemListProps {
    variant?: ActionsPlayerVariants
    round?: RoundTraining
    onCallBack?: () => void
    isActiveIcon?: boolean
    needArrowIcon?: boolean
    isCommandsPlayer?: boolean
    exercise: Exercise
    exCounterType?: ExCounterType
}