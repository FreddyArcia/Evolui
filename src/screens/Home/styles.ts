import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    card: {
      overflow: 'hidden',
      borderRadius: 16,
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
    },
  })
