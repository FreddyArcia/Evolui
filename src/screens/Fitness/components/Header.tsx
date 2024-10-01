import { LandingHeader } from '@Evolui/components'
import { IconAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Text, switchColor } from '@Evolui/design-system'

export const FitnessHeader = () => {
  const { colorScheme } = useColorScheme()

  return (
    <LandingHeader
      isHome
      leftTools={
        <Box
          style={{
            padding: 8,
            borderRadius: 24,
          }}
        >
          <IconAtom name='medal-evolui' color={switchColor(colorScheme, 'body_primary_text')} size={24} />
        </Box>
      }
      title={<Text.H1Bold textAlign="center">evolui</Text.H1Bold>}
      
    />
  )
}
