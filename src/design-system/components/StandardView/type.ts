import { StyleProp, ViewProps, ViewStyle } from 'react-native'
import { StyledProps } from '../types'

export interface StandardViewProps {
  style?: StyleProp<ViewStyle> & StyledProps & ViewProps
  children?: React.ReactNode
  cta?: React.ReactNode
  topColor?: Color
  hookTop?: React.ReactNode
  withBottomBar?: boolean
  useFlatList?: boolean
}
