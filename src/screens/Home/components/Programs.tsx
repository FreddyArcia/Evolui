import { Box } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'

export const Programs = () => {
  const { colorScheme } = useColorScheme()
  
  return (
    <Box px={20}>
      <Box style={[styles(colorScheme).card, { minHeight: 197, width: '100%' }]} />
    </Box>
  )
}
