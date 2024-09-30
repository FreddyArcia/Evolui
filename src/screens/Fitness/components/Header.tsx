import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Icon, Text, switchColor } from '@Evolui/design-system'

export const FitnessHeader = () => {
  const { colorScheme } = useColorScheme()

  return (
    <LandingHeader
      isHome
      leftTools={
        <Box
          style={{
            padding: 8,
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 24,
          }}
        >
          <Icon name="edit-2-fill" size={24} />
        </Box>
      }
      title={<Text.H1Bold textAlign="center">evolui</Text.H1Bold>}
      tools={
        <Box
          style={{
            padding: 8,
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 24,
          }}
        >
          <Icon name="user-3-fill" size={24} />
        </Box>
      }
    />
  )
}
