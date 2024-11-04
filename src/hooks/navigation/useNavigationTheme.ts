import { useColorScheme } from '@Evolui/contexts'
import { darkNavigationTheme, lightNavigationTheme, switchColor, themeColors } from '@Evolui/design-system/config'
import { useMemo } from 'react'

import { useTheme } from '../useTheme'

export const useNavigationTheme = () => {
  const { colorScheme } = useColorScheme()

  const tabBarTheme = useMemo(
    () => ({
      tabBarActiveTintColor: '#00ffa0',
      tabBarInactiveTintColor: '#ffa000',
      tabBarStyle: {
        backgroundColor:'#00ff00',
        paddingTop: 16,
      },
      tabBarIconStyle: {
        marginTop: 0,
      },
    }),
    [themeColors, colorScheme]
  )

  const navigationTheme = colorScheme === 'dark' ? darkNavigationTheme : lightNavigationTheme

  return {
    navigationTheme,
    tabBarTheme,
  }
}
