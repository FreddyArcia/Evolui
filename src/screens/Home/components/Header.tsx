import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Icon, Text, switchColor } from '@Evolui/design-system'
import { LogoEvolui } from 'assets/icons/general/logoEvolui'

export const HomeHeader = () => {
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
      title={<LogoEvolui color={switchColor(colorScheme, 'body_primary_text')} size={83} />}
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
