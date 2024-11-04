import { StyleProp, TextStyle, ViewStyle } from "react-native"

export type ButtonVariants = 'primary' | 'secondary' | 'ghost' | 'link' | 'outline' | 'disabled' | 'icon'
export interface ButtonAtomProps {
  children: React.ReactNode | string
  variant: ButtonVariants
  isFocus: boolean
  disabled: boolean
  onPress: () => void
  onLongPressCallBack: () => void
  style: StyleProp<ViewStyle>
  styleText: StyleProp<TextStyle>
}