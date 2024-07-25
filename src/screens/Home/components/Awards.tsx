import { Box, Column, Row, Text } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'

export const Awards = () => {
  const { colorScheme } = useColorScheme()

  return (
    <Box p={20} style={{ gap: 32 }}>
      <Text.H3Bold>Conquistas</Text.H3Bold>
      <Row style={{ gap: 16 }} alignItems="stretch">
        <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
          <Box style={[styles(colorScheme).card, { minHeight: 127 }]} />
        </Column>
        <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
          <Box style={[styles(colorScheme).card, { minHeight: 127 }]} />
        </Column>
        <Column style={{ gap: 16, flex: 1, height: 'auto' }}>
          <Box style={[styles(colorScheme).card, { minHeight: 127 }]} />
        </Column>
      </Row>
    </Box>
  )
}
