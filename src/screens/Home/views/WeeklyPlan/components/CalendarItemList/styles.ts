import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const internalStyles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    cardSmall: {
      overflow: 'hidden',
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 4,
      position: 'relative',
    },
    cardMedium: {
      overflow: 'hidden',
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      height: 60,
      paddingRight: 4,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      borderRadius: 4,
      position: 'relative',
      borderStyle: 'solid',
      borderWidth: 0.5,
      borderColor: '#C7C6C4',
    },
  })
