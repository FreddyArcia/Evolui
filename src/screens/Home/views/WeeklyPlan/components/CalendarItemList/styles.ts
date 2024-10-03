import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const internalStyles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    card: {
      overflow: 'hidden',
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      height: 44,
      paddingRight: 4,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 4,
      position: 'relative',
    },
  })
