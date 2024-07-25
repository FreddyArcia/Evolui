import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Icon, Text, switchColor } from '@Evolui/design-system'

export const HomeHeader = () => {
  const { colorScheme } = useColorScheme()

  return (
    <LandingHeader
      leftTools={
        <Box
          style={{
            padding: 8,
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 30,
          }}
        >
          <Icon name="edit-2-fill" size={30} />
        </Box>
      }
      title={<Text.H1Bold textAlign="center">evolui</Text.H1Bold>}
      tools={
        <Box
          style={{
            padding: 8,
            backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            borderRadius: 30,
          }}
        >
          <Icon name="user-3-fill" size={30} />
        </Box>
      }
    />
  )
}
