import { Box, switchColor } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'

export const Challenges = () => {
  const { colorScheme } = useColorScheme()

  return (
    <Box px={20}>
      <Box
        style={[
          {
            ...styles(colorScheme).card,
            backgroundColor: switchColor(colorScheme, 'body_contrast_bg'),
          },
          { minHeight: 197, width: '100%' },
        ]}
      />
    </Box>
  )
}
