import { StyleProp, ViewStyle } from "react-native"

type ButtonVariants = 'primary' | 'secondary' | 'ghost' | 'link' | 'outline' | 'disabled'
export interface ButtonAtomProps {
  children?: React.ReactNode | string
  variant?: ButtonVariants
  onPress?: () => void
  onLongPressCallBack?: () => void
  style?: StyleProp<ViewStyle>
}