import { useColorScheme } from '@Evolui/contexts'
import { theme } from '@Evolui/design-system/config'

export const useTheme = (): AppTheme => {
  const { colorScheme } = useColorScheme()

  return theme[colorScheme]
}
