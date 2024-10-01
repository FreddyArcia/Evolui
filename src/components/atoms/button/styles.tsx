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
      borderRadius: 26,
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
      backgroundColor: switchColor(colorScheme, 'btn_outline_bg'),
      borderColor: switchColor(colorScheme, 'btn_outline_border'),
      borderStyle: 'solid',
      borderWidth: 1,
      color: switchColor(colorScheme, 'btn_outline_text'),
    },
    ghost: {
      backgroundColor: switchColor(colorScheme, 'btn_ghost_bg'),
      color: switchColor(colorScheme, 'btn_ghost_text'),
      borderRadius: 0,
      padding: 0,
    },
    link: {
      padding: 0,
      borderRadius: 12,
      backgroundColor: switchColor(colorScheme, 'btn_link_bg'),
      borderBottomColor: switchColor(colorScheme, 'btn_link_border'),
      color: switchColor(colorScheme, 'btn_link_text'),
      fontWeight: 400,
    },
    disabled: {
      opacity: 0.4
    },
    text: {
      backgroundColor: 'transparent',
      textAlign: 'center',
      fontWeight: 700,
    },
    icon: {
      backgroundColor: switchColor(colorScheme, 'btn_icon_bg'),
      borderBottomColor: switchColor(colorScheme, 'btn_icon_border'),
      color: switchColor(colorScheme, 'btn_icon_text'),
      padding: 8,
      borderRadius: 20,
    },
  })