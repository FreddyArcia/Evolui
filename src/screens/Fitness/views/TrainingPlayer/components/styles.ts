import { ColorSchemeName } from '@Evolui/contexts'
import { addAlphaToColor, switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'
import { ActionsPlayerVariants } from './type'

export const styles = (colorScheme: ColorSchemeName, variant?: ActionsPlayerVariants) =>
  StyleSheet.create({
    playerContainar: {
      width: '100%',
      paddingHorizontal: 16,
    },
    playerBox: {
      width: '100%',
      zIndex: 1,
    },
    playerCard: {
      padding: 0,
      paddingHorizontal: variant === 'listPlayer' ? 8 : 0,
      paddingTop: variant === 'listPlayer' ? 2 : 0,
      width: '100%',
      height: variant === 'listPlayer' ? 155 : 'auto',
      gap: 4,
      overflow: 'hidden',
      borderRadius: variant === 'listPlayer' ? 12 : 0,
      borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
      borderWidth: variant === 'listPlayer' ? 1 : 0,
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
    treiningStep: {
      borderWidth: 2 ,
      borderColor: switchColor(colorScheme, 'brand_primary_color'), 
      alignItems: 'center',
      justifyContent: 'center',
      width: 70,
      height: 70,
      borderRadius: 35,
    },
  })
