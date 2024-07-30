import { ColorSchemeName } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'
import { StyleSheet } from 'react-native'

export const styles = (colorScheme: ColorSchemeName) =>
  StyleSheet.create({
    container: {
      backgroundColor: '#d030de',
      padding: 0,
      borderWidth: 0,
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
    },
    rightActionContainer: {
      backgroundColor: '#DE3730',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      width: 80,
      minHeight: 50,
      borderTopEndRadius: 8,
      borderBottomEndRadius: 8,
      marginRight: 8,
    },
    wrapper: {
      backgroundColor: '#3330de',
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
    },
    box: {
      backgroundColor: '#30cade',
      width: '100%',
      borderRadius: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    ctaBox: {
      backgroundColor: '#30de73',
      width: '100%',
      height: 'auto',
      minHeight: 'auto',
      padding: 0,
      borderRadius: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      backgroundColor: '#44de30',
      paddingVertical: 8,
      minHeight: 50,
      width: '100%',
    },
    leftAction: {
      justifyContent: 'center',
    },
    rightAction: {
      backgroundColor: '#93de30',
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      height: '100%',
    },
    actionButton: {
      width: '100%',
      height: '100%',
      padding: 0,
      borderRadius: 0,
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    actionText: {
      color: '#fff',
      fontWeight: '600',
    },
  })
