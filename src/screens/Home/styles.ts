import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    menstruationIcon: {
      width: 13,
      height: 21,
      borderWidth: 1,
      borderRadius: 13,
      marginBottom: 4
    },
    menstruationV1: {
      backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
      borderColor: switchColor(colorScheme, 'body_secondary_text'),
    },
    menstruationV2: {
      backgroundColor: switchColor(colorScheme, 'body_secondary_bg'),
      borderColor: switchColor(colorScheme, 'body_secondary_bg'),
    },
    menstruationV3: {
      backgroundColor: '#EB9FBD',
      borderColor: '#EB9FBD',
    },
    card: {
      overflow: 'hidden',
      width: '100%',
      borderRadius: 16,
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
    },
  })
