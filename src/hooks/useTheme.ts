import { useColorScheme } from '@app/contexts'
import { theme } from '@app/design-system/config'

export const useTheme = (): AppTheme => {
  const { colorScheme } = useColorScheme()

  return theme[colorScheme]
}
