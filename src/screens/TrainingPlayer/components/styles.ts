import { ColorSchemeName } from '@Evolui/contexts'
import { addAlphaToColor, switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'
export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    playerContainar: {
      width: '100%',
      marginBottom: 16,
    },
    playerBox: {
      width: '100%',
      zIndex: 1,
      paddingLeft: 20,
      paddingRight: 20,
    },
    playerCard: {
      padding: 12,
      paddingTop: 4,
      paddingBottom: 4,
      width: '100%',
      height: 180,
      gap: 4,
      overflow: 'hidden',
      borderRadius: 12,
      borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      borderWidth: 1,
    },
    absoluteGradientBox: {
      width: '100%',
      height: '120%',
      left: 0,
      bottom: -24,
      zIndex: 0,
    },
    calendarBox: {
      gap: 4,
      overflow: 'hidden',
      borderRadius: 12,
      borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 10),
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      borderWidth: 1,
    },
  })