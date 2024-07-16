import { StyleProp, ViewStyle } from 'react-native'

export interface StandardViewProps {
  style?: StyleProp<ViewStyle>
  children?: React.ReactNode
  cta?: React.ReactNode
  topColor?: Color
  hookTop?: React.ReactNode
  wethBottomBar?: boolean
  useFlatList?: boolean
}
