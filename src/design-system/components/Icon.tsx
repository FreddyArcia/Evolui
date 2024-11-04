import { useTheme } from '@Evolui/hooks'
import { IconNames } from '@Evolui/types/icon'
import { getColorValue } from '@Evolui/utils'
import { createIconSetFromIcoMoon } from '@expo/vector-icons'
import iconJson from 'assets/icomoon/selection.json'
import { StyleProp, ViewStyle } from 'react-native'
import { themeColors } from '../config'

export type IconProps = {
  style?: StyleProp<ViewStyle>
  color?: ColorNames
  name: IconNames
  size: number
}

const IconFont = createIconSetFromIcoMoon(iconJson, 'IcoMoon', 'icomoon.ttf')

export const Icon = ({ color, name, size, style }: IconProps) => {
  const { colors } = useTheme()

  return (
    <IconFont
      name={name}
      size={size}
      color={getColorValue({ color: color || themeColors.gray[100], colors })}
      style={style}
    />
  )
}
