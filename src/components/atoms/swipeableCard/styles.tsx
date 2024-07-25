import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    container: {
      padding: 0,
      backgroundColor: switchColor(colorScheme, 'btn_primary_bg'),
      borderWidth: 0,
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
    },
    rightActionContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: switchColor(colorScheme, 'btn_primary_text'),
      overflow: 'hidden',
      width: 80,
      height: 50
    },
    wrapper: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    box: {
      width: '100%',
      backgroundColor: '#ffffff',
      borderRadius: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ctaBox: {
      width: '100%',
      height: 'auto',
      minHeight: 'auto',
      padding: 0,
      backgroundColor: '#ffffff',
      borderRadius: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      paddingVertical: 8,
      minHeight: 50,
      width: '100%',
      backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
    },
    leftAction: {
      justifyContent: 'center',
    },
    rightAction: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      height: '100%',
      backgroundColor: 'transparent',
    },
    actionButton: {
      width: '100%',
      padding: 0,
      borderRadius: 0,
      flex: 1,
      color: switchColor(colorScheme, 'btn_primary_text'),
      justifyContent: 'center',
      alignItems: 'center',
    },
    actionText: {
      color: '#fff',
      fontWeight: '600',
    },
  })
