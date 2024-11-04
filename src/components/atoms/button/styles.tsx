import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    btnGeneralStyle: {
      padding: 10,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
    },
    primary: {
      backgroundColor: switchColor(colorScheme, 'btn_primary_bg'),
      borderColor: switchColor(colorScheme, 'btn_primary_bg'),
      color: switchColor(colorScheme, 'btn_primary_text'),
      borderStyle: 'solid',
      borderWidth: 1,
    },
    secondary: {
      backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
      borderColor: switchColor(colorScheme, 'btn_secondary_bg'),
      color: switchColor(colorScheme, 'btn_secondary_text'),
      borderStyle: 'solid',
      borderWidth: 1,
    },
    outline: {
      backgroundColor: switchColor(colorScheme, 'btn_outline_bg'),
      borderColor: switchColor(colorScheme, 'btn_outline_border'),
      color: switchColor(colorScheme, 'btn_outline_text'),
      borderStyle: 'solid',
      borderWidth: 1,
    },
    ghost: {
      backgroundColor: switchColor(colorScheme, 'btn_ghost_bg'),
      color: switchColor(colorScheme, 'btn_ghost_text'),
      borderRadius: 8,
      padding: 0,
    },
    link: {
      borderBottomColor: switchColor(colorScheme, 'btn_link_border'),
      backgroundColor: switchColor(colorScheme, 'btn_link_bg'),
      color: switchColor(colorScheme, 'btn_link_text'),
      borderRadius: 12,
      fontWeight: 400,
      padding: 0,
    },
    disabled: {
      opacity: 0.4,
    },
    text: {
      backgroundColor: 'transparent',
      textAlign: 'center',
      fontWeight: 700,
    },
    text_primary: {
      color: switchColor(colorScheme, 'btn_primary_text'),
    },
    text_secondary: {
      color: switchColor(colorScheme, 'btn_secondary_text'),
    },
    icon: {
      backgroundColor: switchColor(colorScheme, 'btn_icon_bg'),
      borderColor: switchColor(colorScheme, 'btn_icon_border'),
      color: switchColor(colorScheme, 'btn_icon_text'),
      padding: 8,
      borderRadius: 20,
    },
    isFocus: {
      backgroundColor: '#EFF5FF',
      borderColor: '#3479F6',
    },
  })
