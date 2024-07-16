import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    btnGeneralStyle: {
      padding: 16,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 100,
    },
    primary: {
      backgroundColor: switchColor(colorScheme, 'btn_primary_bg'),
      color: switchColor(colorScheme, 'btn_primary_text'),
    },
    secondary: {
      backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
      color: switchColor(colorScheme, 'btn_secondary_text'),
    },
    outline: {
      backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
      borderColor: switchColor(colorScheme, 'btn_secondary_border'),
      color: switchColor(colorScheme, 'btn_secondary_text'),
    },
    ghost: {
      backgroundColor: switchColor(colorScheme, 'btn_ghost_bg'),
      color: switchColor(colorScheme, 'btn_ghost_text'),
    },
    link: {
      paddingVertical: 0,
      backgroundColor: switchColor(colorScheme, 'btn_link_bg'),
      borderBottomColor: switchColor(colorScheme, 'btn_link_border'),
      color: switchColor(colorScheme, 'btn_link_text'),
    },
    disabled: {
      backgroundColor: switchColor(colorScheme, 'btn_link_bg'),
      borderBottomColor: switchColor(colorScheme, 'btn_link_border'),
      color: switchColor(colorScheme, 'btn_link_text'),
    },
    text: {
      backgroundColor: 'transparent',
      textAlign: 'center',
    },
  })