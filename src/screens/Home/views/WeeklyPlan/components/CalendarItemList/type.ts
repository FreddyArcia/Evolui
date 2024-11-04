import { Training } from "@Evolui/api/firestore/plans/type"
import { StyleProp, TextStyle, ViewStyle } from "react-native"

type CalendarItemListVariants = 'primary' | 'secondary' | 'ghost' | 'link' | 'outline' | 'disabled' | 'icon'
export interface CalendarItemListProps {
  children?: React.ReactNode | string
  variant?: CalendarItemListVariants
  disabled?: boolean
  onPress?: (index: number) => void
  onLongPressCallBack?: () => void
  style?: StyleProp<ViewStyle>
  styleText?: StyleProp<TextStyle>
  data?: Training[]
}