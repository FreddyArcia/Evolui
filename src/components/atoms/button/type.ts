import { StyleProp, TextStyle, ViewStyle } from "react-native"

type ButtonVariants = 'primary' | 'secondary' | 'ghost' | 'link' | 'outline' | 'disabled' | 'icon'
export interface ButtonAtomProps {
  children?: React.ReactNode | string
  variant?: ButtonVariants
  disabled?: boolean
  onPress?: () => void
  onLongPressCallBack?: () => void
  style?: StyleProp<ViewStyle>
  styleText?: StyleProp<TextStyle>
}