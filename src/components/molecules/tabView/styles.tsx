import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    headerBox: {
      backgroundColor: switchColor(colorScheme, 'tab_secondary_bg'),
      borderRadius: 100,
      padding: 4,
      gap: 16
    },
    active: {

    },
    inactive: {

    }
  })
