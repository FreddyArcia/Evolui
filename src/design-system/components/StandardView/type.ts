import { StyleProp, ViewProps, ViewStyle } from 'react-native'
import { StyledProps } from '../types'

export interface StandardViewProps {
  style: StyleProp<ViewStyle> & StyledProps & ViewProps
  children: React.ReactNode
  cta: React.ReactNode
  topColor: Color
  hookTop: React.ReactNode
  hookBottom: React.ReactNode
  lightBox: React.ReactNode
  openLightBox: boolean
  withBottomBar: boolean
  useFlatList: boolean
  refreshing: boolean
  onRefresh: () => void
}
