
import { switchColor } from '@Evolui/design-system/config'
import { StyleSheet} from 'react-native'

export const styles = (colorScheme: 'light' | 'dark', topColor?: Color) =>
StyleSheet.create({
  TrainingScreen: {
    width: '100%',
    position: 'absolute',
    top: 0,
    backgroundColor: switchColor(colorScheme, topColor ?? 'body_primary_bg'),
    zIndex: 2,
  },
  FloatingBtn: {
    position: 'absolute',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
})