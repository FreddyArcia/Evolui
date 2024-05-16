import { useColorScheme } from '@Evolui/contexts'
import { darkNavigationTheme, lightNavigationTheme, themeColors } from '@Evolui/design-system/config'
import { useMemo } from 'react'

import { useTheme } from '../useTheme'

export const useNavigationTheme = () => {
  const { colorScheme } = useColorScheme()

  const tabBarTheme = useMemo(
    () => ({
      tabBarActiveTintColor: themeColors.gray[100],
      tabBarInactiveTintColor: themeColors.gray[200],
      tabBarStyle: {
        backgroundColor:
          colorScheme === 'dark' ? themeColors.black : themeColors.white,
        paddingTop: 4,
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
